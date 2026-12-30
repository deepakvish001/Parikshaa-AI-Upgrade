import json


def screen(fields, needs, deadline, call):
    # TODO: gather the names, make the calls, build the answer
    return {"data": {}, "why": {}, "partial": True, "ms": deadline}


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
