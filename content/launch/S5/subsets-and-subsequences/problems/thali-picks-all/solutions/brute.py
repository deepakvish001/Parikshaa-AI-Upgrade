import sys

# Brute force: no recursion. Count masks 0 .. 2^n - 1 and read dish 0 as the HIGHEST bit,
# so the masks come out in the same order as "skip first, then take".
data = sys.stdin.read().split()
n, budget = int(data[0]), int(data[1])
prices = [int(x) for x in data[2:2 + n]]
out = []
count = 0
for m in range(1 << n):
    chosen = [prices[i] for i in range(n) if (m >> (n - 1 - i)) & 1]
    out.append(" ".join([str(len(chosen))] + [str(x) for x in chosen]))
    if sum(chosen) <= budget:
        count += 1
out.append(str(count))
print("\n".join(out))
