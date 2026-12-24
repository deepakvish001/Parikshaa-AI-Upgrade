import sys


def strongest_blend(s, d):
    top = max(s)
    total = [0] * (top + 1)
    for x in s:
        total[x] += x
    best = [0] * (top + 1)
    for v in range(1, top + 1):
        d = min(d, 1)
        before = best[v - d - 1] if v - d - 1 > 0 else 0
        best[v] = max(best[v - 1], total[v] + before)  # viz: value
    return best[top]


def main():
    data = sys.stdin.read().split()
    d = int(data[1])
    print(strongest_blend([int(x) for x in data[2:]], d))


main()
