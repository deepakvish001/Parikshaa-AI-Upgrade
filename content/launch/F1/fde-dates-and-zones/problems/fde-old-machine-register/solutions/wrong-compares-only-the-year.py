import json


def read_register(today, machines):
    def iso(text, near, step):
        day, month, year = text.split("/")
        if len(year) == 4:
            return "%s-%s-%s" % (year, month, day)
        full = int(near[:2]) * 100 + int(year)
        found = "%d-%s-%s" % (full, month, day)
        if (step < 0 and found[:4] > near[:4]) or (step > 0 and found[:4] < near[:4]):
            found = "%d-%s-%s" % (full + step, month, day)
        return found

    answer = []
    for m in machines:
        bought = iso(m["bought"], today, -100)
        until = m["insured_until"]
        if until is not None:
            until = iso(until, bought, 100)
        insured = until is not None and until >= today
        answer.append({"id": m["id"], "bought": bought, "insured_until": until, "insured": insured})
    return answer


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_register(case["today"], case["machines"]), sort_keys=True))


main()
