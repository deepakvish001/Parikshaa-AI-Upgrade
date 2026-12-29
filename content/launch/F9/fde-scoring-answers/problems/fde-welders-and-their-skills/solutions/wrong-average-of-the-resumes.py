import json
from collections import Counter


def skill_report(aliases, resumes):
    def names(skills):
        clean = [s.strip().lower() for s in skills]
        return {aliases.get(s, s) for s in clean}

    def top(counts):
        return min(counts, key=lambda s: (-counts[s], s)) if counts else None

    def percent(a, b):
        return (200 * a + b) // (2 * b) if b else None

    found, extra, missed = 0, Counter(), Counter()
    parts = {"p": [], "r": []}
    for r in resumes:
        key, read = names(r["key"]), names(r["read"])
        found += len(key & read)
        if read:
            parts["p"].append(len(key & read) / len(read))
        if key:
            parts["r"].append(len(key & read) / len(key))
        extra.update(read - key)
        missed.update(key - read)
    more, less = sum(extra.values()), sum(missed.values())

    def mean(xs):
        return int(100 * sum(xs) / len(xs) + 0.5) if xs else None
    return {
        "found": found, "extra": more, "missed": less,
        "precision": mean(parts["p"]), "recall": mean(parts["r"]),
        "most_extra": top(extra), "most_missed": top(missed),
    }


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(skill_report(case["aliases"], case["resumes"]), sort_keys=True))


main()
