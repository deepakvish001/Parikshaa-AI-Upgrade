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
    # TODO: put the records into blocks and compare only inside them
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        slow = SlowComparison({r["id"]: r.pop("person") for r in case["records"]})
        pairs = find_same(case["records"], slow.same, case["cap"])
        print(json.dumps({"asked": slow.asked, "pairs": sorted(sorted(p) for p in pairs)}, sort_keys=True))


main()
