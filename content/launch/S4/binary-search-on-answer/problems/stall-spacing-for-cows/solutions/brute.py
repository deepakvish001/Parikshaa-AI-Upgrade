import sys

# Plainly correct, with no greedy and no binary search: a table over the sorted stalls.
# best[k][i] = the largest smallest gap when k cows stand in stalls 0..i and the last cow is in stall i
# (-1 when k cows cannot end in stall i). O(n^2 * c), fine for small tests.
data = sys.stdin.read().split()
n, c = int(data[0]), int(data[1])
x = sorted(int(v) for v in data[2:2 + n])
INF = float("inf")
best = [[-1] * n for _ in range(c + 1)]
for i in range(n):
    best[1][i] = INF
for k in range(2, c + 1):
    for i in range(n):
        b = -1
        for j in range(i):
            if best[k - 1][j] != -1:
                v = min(best[k - 1][j], x[i] - x[j])
                if v > b:
                    b = v
        best[k][i] = b
print(max(best[c]))
