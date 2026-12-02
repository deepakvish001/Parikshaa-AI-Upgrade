import sys

# Plainly correct: the number k is a divisor of n // k numbers among 1..n,
# so the total is n // 1 + n // 2 + ... + n // n. O(n) per question.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for i in range(1, q + 1):
    n = int(data[i])
    total = 0
    for k in range(1, n + 1):
        total += n // k
    out.append(total)
print("\n".join(map(str, out)))
