import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    planes = [tuple(data[1 + 3 * i:4 + 3 * i]) for i in range(n)]
    sets = []
    for ax, ay, _ in planes:
        sets.append({j for j, (x, y, _) in enumerate(planes) if ax * y - ay * x >= 0 and ax * x + ay * y >= 0})
    print(max(sum(planes[j][2] for j in a | b) for a in sets for b in sets))


main()
