import sys

# Plainly correct, a different idea from the greedy: the answer is n minus the largest number of
# pairs k. If k pairs are possible, the 2k lightest people can also form k pairs (swap anyone for a
# lighter person and every boat still fits), and 2k given people can be paired exactly when the
# lightest with the heaviest, the 2nd lightest with the 2nd heaviest, ... all fit. So try every k.
data = sys.stdin.read().split()
n, cap = int(data[0]), int(data[1])
w = sorted(int(x) for x in data[2:2 + n])
best = 0
for k in range(n // 2 + 1):
    if all(w[i] + w[2 * k - 1 - i] <= cap for i in range(k)):
        best = k
print(n - best)
