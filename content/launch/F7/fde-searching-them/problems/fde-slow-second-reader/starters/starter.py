import sys
import json


class Scorer:
    """The vendor's scorer: it reads the beginning of each text and is sometimes busy."""

    def __init__(self, case):
        self.limit, self.size, self.calls = case["limit"], case["size"], case["calls"]
        self.busy, self.worth, self.used = set(case["busy"]), case["worth"], 0

    def left(self):
        return self.calls - self.used

    def rate(self, texts):
        if self.left() <= 0:
            sys.exit("no calls left")
        if not 1 <= len(texts) <= self.size:
            sys.exit("a call takes 1 to %d texts, you sent %d" % (self.size, len(texts)))
        self.used += 1
        if self.used in self.busy:
            return None
        return [sum(self.worth.get(w, 0) for w in set(x.split()[:self.limit])) for x in texts]


def second_look(scorer, hits, k):
    # TODO: cut into pieces, rate them within the calls, then order the hits
    return [h["id"] for h in hits[:k]]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        scorer = Scorer(case)
        ids = second_look(scorer, case["hits"], case["k"])
        print(json.dumps({"ids": ids, "calls": scorer.used}, sort_keys=True))


main()
