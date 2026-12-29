import json
from fractions import Fraction


def why_it_fell(last, now, alarm):
    def score(mix, quality):
        total = Fraction(0)
        for kind, row in mix.items():
            seen = quality.get(kind, row)
            total += row["came"] * Fraction(seen["right"], seen["checked"])
        return total / sum(row["came"] for row in mix.values())

    def shown(x):
        return (20000 * x.numerator + x.denominator) // (2 * x.denominator)

    before, today, same = score(last, last), score(now, now), score(last, now)
    line = Fraction(alarm, 100)
    before, today, same = (Fraction(shown(x), 10000) for x in (before, today, same))
    if before - same >= line:
        verdict = "sorter"
    elif before - today >= line:
        verdict = "mix"
    else:
        verdict = "steady"
    return {
        "last": shown(before),
        "now": shown(today),
        "same_mix": shown(same),
        "new_kinds": sorted(k for k in now if k not in last),
        "verdict": verdict,
    }


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(why_it_fell(case["last"], case["now"], case["alarm"]), sort_keys=True))


main()
