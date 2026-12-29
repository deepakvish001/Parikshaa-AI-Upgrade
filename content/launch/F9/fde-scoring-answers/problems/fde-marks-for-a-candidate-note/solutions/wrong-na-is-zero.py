import json
from fractions import Fraction


def note_score(rubric, marks, faults):
    unmarked = [x["id"] for x in rubric["lines"] if marks.get(x["id"]) is None]
    if unmarked:
        return {"score": None, "unmarked": unmarked}
    asked = rubric["lines"] if any(m != "na" for m in marks.values()) else []
    marks = {k: 0 if m == "na" else m for k, m in marks.items()}
    if not asked:
        return {"score": None, "unmarked": []}
    weight = sum(x["weight"] for x in asked)
    earned = sum(Fraction(x["weight"] * marks[x["id"]], x["out_of"]) for x in asked)
    score = 100 * earned / weight
    for name in set(faults):
        score -= rubric["faults"][name]
    if any(x["must"] and marks[x["id"]] == 0 for x in asked):
        score = min(score, rubric["cap"])
    score = Fraction(max(score, 0))
    return {"score": (2 * score.numerator + score.denominator) // (2 * score.denominator), "unmarked": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps([note_score(case["rubric"], n["marks"], n["faults"]) for n in case["notes"]], sort_keys=True))


main()
