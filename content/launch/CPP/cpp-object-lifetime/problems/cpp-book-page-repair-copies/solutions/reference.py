import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    torn = [0]
    for _ in range(n):
        next(data)
        torn.append(next(data))
    copies, out = 0, []
    for _ in range(q):
        kind, a, b = next(data), next(data), next(data)
        if kind == 1:
            torn[a] = max(0, torn[a] - b)
            out.append(f"{torn[a]} {copies}")
        elif kind == 2:
            copies += 1
            out.append(f"{max(0, torn[a] - b)} {torn[a]} {copies}")
        else:
            out.append(("yes " if torn[a] > torn[b] else "no ") + str(copies))
    print("\n".join(out))


main()
