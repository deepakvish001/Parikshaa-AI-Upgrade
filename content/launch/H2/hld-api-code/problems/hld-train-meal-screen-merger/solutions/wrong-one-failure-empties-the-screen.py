import json


def screen(fields, needs, deadline, call):
    wanted = {}

    def want(field):
        service, name = field.split(".")
        if service not in wanted:
            wanted[service] = []
            if service in needs:
                want(needs[service])
        if name not in wanted[service]:
            wanted[service].append(name)

    for field in fields:
        want(field)

    results = {}  # service -> (reason or None, the moment it was over, data)

    def result(service):
        if service not in results:
            results[service] = work_out(service)
        return results[service]

    def work_out(service):
        start, given = 0, None
        if service in needs:
            giver, name = needs[service].split(".")
            reason, start, data = result(giver)
            if reason is not None or start == deadline:
                return "skipped", 0, None
            given = data[name]
        ms, data = call(service, wanted[service], given)
        if start + ms > deadline:
            return "late", deadline, None
        return ("failed" if data is None else None), start + ms, data

    answer = {"data": {}, "why": {}}
    for field in fields:
        service, name = field.split(".")
        reason, _, data = result(service)
        answer["data"][field] = None if reason else data[name]
        if reason:
            answer["why"][field] = reason
    if answer["why"]:
        first = next(iter(answer["why"].values()))
        answer = {"data": dict.fromkeys(fields), "why": {f: answer["why"].get(f, first) for f in fields}}
    answer["partial"] = bool(answer["why"])
    answer["ms"] = max(moment for _, moment, _ in results.values())
    return answer


# ---- The program around your function. ----
def main():
    for _ in range(int(input())):
        ask = json.loads(input())
        notes = []

        def call(service, names, given):
            shown = "" if given is None else f"<-{given}"
            notes.append(f"{service}({','.join(sorted(names))}{shown})")
            fake = ask["services"][service]
            if fake["data"] is None:
                return fake["ms"], None
            return fake["ms"], {name: fake["data"][name] for name in names}

        answer = screen(ask["fields"], ask["needs"], ask["deadline"], call)
        print("calls", *sorted(notes))
        print(answer["ms"], "partial" if answer["partial"] else "whole")
        for field, value in answer["data"].items():
            reason = [answer["why"][field]] if field in answer["why"] else []
            print(field, "null" if value is None else value, *reason)


main()
