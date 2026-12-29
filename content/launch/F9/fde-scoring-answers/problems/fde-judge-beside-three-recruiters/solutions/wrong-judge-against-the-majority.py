import json
from fractions import Fraction


def judge_report(notes, margin, least):
    def percent(x):
        return (200 * x.numerator + x.denominator) // (2 * x.denominator)

    used = lenient = harsh = 0
    equal = pairs = hits = 0
    total = {"pass": 0, "fail": 0}
    for note in notes:
        marks, judge = list(note["people"].values()), note["judge"]
        if judge is None or len(marks) < 2:
            continue
        used += 1
        n, p = len(marks), marks.count("pass")
        f = n - p
        equal += p * (p - 1) // 2 + f * (f - 1) // 2
        pairs += n * (n - 1) // 2
        hits += 0 if p == f else n if (p > f) == (judge == "pass") else 0
        total["pass"] += p
        total["fail"] += f
        lenient += judge == "pass" and 2 * f > n
        harsh += judge == "fail" and 2 * p > n
    report = {"used": used, "lenient": lenient, "harsh": harsh, "people": None, "judge": None, "one_word": None, "verdict": "too few notes"}
    if used == 0:
        return report
    seen = total["pass"] + total["fail"]
    people, beside, lazy = Fraction(equal, pairs), Fraction(hits, seen), Fraction(max(total.values()), seen)
    report.update(people=percent(people), judge=percent(beside), one_word=percent(lazy))
    if used >= least:
        if beside < people - Fraction(margin, 100):
            report["verdict"] = "below people"
        elif beside <= lazy:
            report["verdict"] = "no better than one word"
        else:
            report["verdict"] = "can stand in"
    return report


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(judge_report(case["notes"], case["margin"], case["least"]), sort_keys=True))


main()
