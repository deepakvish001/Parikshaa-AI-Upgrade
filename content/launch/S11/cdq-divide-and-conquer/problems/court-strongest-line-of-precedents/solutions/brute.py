import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    rows = [data[1 + 4 * i:5 + 4 * i] for i in range(data[0])]
    best = []
    for a, s, t, w in rows:
        gain = [best[j] + rows[j][1] * t for j in range(len(best)) if rows[j][0] <= a]
        best.append(w + max([0] + gain))
    print(max(best))


main()
