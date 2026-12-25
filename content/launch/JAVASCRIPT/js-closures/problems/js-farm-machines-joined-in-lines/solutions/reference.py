import sys


def step(kind, v, x):
    if kind == "add":
        return (x + v) % 10007
    if kind == "mul":
        return (x * v) % 10007
    if kind == "sub":
        return x - v if x > v else 0
    if kind == "cap":
        return v if x > v else x
    return x // v


def main():
    words = iter(sys.stdin.read().split())
    n, q = int(next(words)), int(next(words))
    lines = []
    for _ in range(n):
        kind = next(words)
        lines.append([(kind, int(next(words)))])
    for _ in range(q):
        how = next(words)
        parts = [int(next(words)) for _ in range(int(next(words)))]
        if how == "C":
            parts = parts[::-1]
        flat = []
        for p in parts:
            flat += lines[p]
        lines.append(flat)
        results = []
        for _ in range(int(next(words))):
            x = int(next(words))
            for kind, v in flat:
                x = step(kind, v, x)
            results.append(str(x))
        print(" ".join(results))


main()
