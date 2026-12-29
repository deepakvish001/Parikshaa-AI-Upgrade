import json
from collections import Counter
from fractions import Fraction


def score_by_kind(results, real, least, gap):
    def percent(x):
        if x is None:
            return None
        return (200 * x.numerator + x.denominator) // (2 * x.denominator)

    seen = Counter(r["kind"] for r in results)
    good = Counter(r["kind"] for r in results if r["right"])
    share = {k: Fraction(good[k], seen[k]) for k in seen}
    whole = Fraction(sum(good.values()), len(results)) if results else None
    judged = [k for k in seen if seen[k] >= least]
    weight = sum(1 for k in real if k in share and real[k])
    hoped = sum(share[k] for k in real if k in share and real[k])
    return {
        "all": percent(whole),
        "kinds": {k: percent(share[k]) for k in share},
        "too_few": sorted(k for k in set(seen) | set(real) if seen[k] < least),
        "weak": sorted(k for k in judged if share[k] <= whole - Fraction(gap, 100)),
        "real_life": percent(Fraction(hoped, weight)) if weight else None,
    }


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(score_by_kind(case["results"], case["real"], case["least"], case["gap"]), sort_keys=True))


main()
