import sys
import json


class SlowComparison:
    """The careful comparison: it knows the persons and counts how often it is asked."""

    def __init__(self, person):
        self.person, self.asked = person, 0

    def same(self, a, b):
        self.asked += 1
        if self.asked > 1000000:
            sys.exit("more than 1000000 comparisons: this would run all night")
        return self.person[a["id"]] == self.person[b["id"]]


def find_same(records, same, cap):
    blocks = {}
    for i, r in enumerate(records):
        if r["phone"] is not None:
            blocks.setdefault(("phone", r["phone"][-4:]), []).append(i)
        if r["born"] is not None:
            blocks.setdefault(("name", r["name"][:3], r["born"]), []).append(i)
    out = {i for b in blocks.values() if len(b) > cap for i in b}
    blocks = {k: b if len(b) > cap else [i for i in b if i not in out] for k, b in blocks.items()}
    asked, pairs = set(), []
    for block in blocks.values():
        if len(block) > cap:
            continue
        for at, j in enumerate(block):
            for i in block[:at]:
                if (i, j) in asked:
                    continue
                asked.add((i, j))
                if same(records[i], records[j]):
                    pairs.append([records[i]["id"], records[j]["id"]])
    return pairs


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        slow = SlowComparison({r["id"]: r.pop("person") for r in case["records"]})
        pairs = find_same(case["records"], slow.same, case["cap"])
        print(json.dumps({"asked": slow.asked, "pairs": sorted(sorted(p) for p in pairs)}, sort_keys=True))


main()
