import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, q = data[:3]
    chair = data[3:3 + k]
    best = []
    taken = set()
    for t in range(k + 1):
        if t:
            taken.add(chair[t - 1])
        longest = run = 0
        for c in range(1, n + 1):
            run = 0 if c in taken else run + 1
            longest = max(longest, run)
        best.append(longest)
    out = []
    for f in data[3 + k:]:
        answer = -1
        for t in range(k + 1):
            if best[t] >= f:
                answer = t
        out.append(answer)
    print(*out)


main()
