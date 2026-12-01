import sys


# Slow: k rounds; each round scans from the start for the first digit that is bigger than the
# next one and strikes it (or strikes the last digit if there is none). Correct, but O(n * k):
# on 1111...9999...0000 with k = 50000 every round walks past 150000 digits.
def smallest_after_strike(s, k):
    d = list(s)
    for _ in range(k):
        i = 0
        while i + 1 < len(d) and d[i] <= d[i + 1]:
            i += 1
        del d[i]
    res = "".join(d).lstrip("0")
    return res if res else "0"


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    out.append(smallest_after_strike(data[1 + 2 * q], int(data[2 + 2 * q])))
print("\n".join(out))
