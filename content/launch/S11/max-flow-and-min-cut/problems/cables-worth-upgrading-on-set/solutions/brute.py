import sys


def smallest(n, cables):
    best = None
    for mask in range(1 << n):
        if mask & 1 and not mask >> (n - 1) & 1:
            cut = sum(c for u, v, c in cables if mask >> (u - 1) & 1 and not mask >> (v - 1) & 1)
            best = cut if best is None else min(best, cut)
    return best


data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
cables = [data[2 + 3 * i:5 + 3 * i] for i in range(m)]
now = smallest(n, cables)
answer = []
for i in range(m):
    cables[i][2] += 1
    if smallest(n, cables) > now:
        answer.append(i + 1)
    cables[i][2] -= 1
print(len(answer))
print(*answer)
