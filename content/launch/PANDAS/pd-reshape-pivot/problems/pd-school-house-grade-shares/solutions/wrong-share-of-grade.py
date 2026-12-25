import sys
import pandas as pd


def grade_shares(results, scale):
    shares = pd.crosstab(results["house"], results["grade"], normalize="columns")
    return shares.reindex(columns=scale, fill_value=0) * 100


def main():
    d = iter(sys.stdin.read().split())
    for _ in range(int(next(d))):
        n = int(next(d))
        g = int(next(d))
        scale = [next(d) for _ in range(g)]
        houses, grades = [], []
        for _ in range(n):
            houses.append(next(d))
            grades.append(next(d))
        out = grade_shares(pd.DataFrame({"house": houses, "grade": grades}), scale)
        print(len(out))
        for name, row in zip(out.index, out.to_numpy(dtype=float).tolist()):
            print(name, *["%.1f" % v for v in row])


main()
