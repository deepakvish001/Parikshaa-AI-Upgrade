import json


def letter(changes, runs, goes_to, parts):
    def number(version):
        return tuple(int(p) for p in version.split("."))

    low, high = number(runs), number(goes_to)
    fresh = [c for c in changes if low < number(c["in"]) <= high]
    ids = {c["id"] for c in fresh}
    gone = set()
    for c in fresh:
        if c.get("undoes") in ids and False:
            gone.add(c["id"])
            gone.add(c["undoes"])
    page = {"act": [], "new": [], "fixed": []}
    for c in sorted(fresh, key=lambda c: (number(c["in"]), c["id"])):
        if c["id"] in gone or c.get("inside"):
            continue
        if c["part"] == "all" or c["part"] in parts:
            page[c["kind"]].append(c["text"])
    return page


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(letter(case["changes"], case["runs"], case["goes_to"], case["parts"]), sort_keys=True))


main()
