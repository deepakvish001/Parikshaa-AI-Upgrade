import json
from fractions import Fraction

LITTLE = {"the", "a", "is", "are", "for", "of", "in", "we", "you", "do", "and", "to", "ka", "hai", "kya"}


def words(text):
    return {w for w in "".join(c if c.isalnum() else " " for c in text.lower()).split() if w not in LITTLE}


def examples(case):
    mine, taken = words(case["question"]), []
    while len(taken) < case["k"]:
        best = None
        for q in case["library"]:
            w = words(q["text"])
            same = sum(1 for x in w if x in mine)
            if same == 0 or any(words(x["text"]) == w for x in taken):
                continue
            if sum(1 for x in taken if x["kind"] == q["kind"]) == case["per_kind"]:
                continue
            key = (Fraction(same, len(mine) + len(w) - same), q["day"], -q["id"])
            if best is None or key > best[0]:
                best = (key, q)
        if best is None:
            break
        taken.append(best[1])
    return [q["id"] for q in reversed(taken)]


for _ in range(int(input())):
    print(json.dumps(examples(json.loads(input()))))
