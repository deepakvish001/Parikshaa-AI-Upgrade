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
    line = []
    for n, h in enumerate(hits):
        ws = h["text"].split()
        for a in range(0, len(ws), scorer.limit):
            line.append((n, " ".join(ws[a:a + scorer.limit])))

    scores = [[] for _ in hits]
    done = 0
    while done < len(line) and scorer.left() > 0:
        part = line[done:done + scorer.size]
        rated = scorer.rate([text for _, text in part])
        if rated is None:
            rated = [0] * len(part)
        for (n, _), score in zip(part, rated):
            scores[n].append(score)
        done += len(part)

    judged, rest = [], []
    for n in range(len(hits)):
        if len(scores[n]) < sum(1 for m, _ in line if m == n):
            rest.append(n)
        elif max(scores[n]) > 0:
            judged.append((-max(scores[n]), n))
    order = [n for _, n in sorted(judged)] + rest
    return [hits[n]["id"] for n in order[:k]]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        scorer = Scorer(case)
        ids = second_look(scorer, case["hits"], case["k"])
        print(json.dumps({"ids": ids, "calls": scorer.used}, sort_keys=True))


main()
