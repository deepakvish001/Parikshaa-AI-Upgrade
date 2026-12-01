import sys
from itertools import combinations

# Brute force: some best set of rounds uses only minutes that are an l or an r of a student
# (any round can slide to the nearest such minute without losing anyone). Try sets of 1, 2, 3, ... such minutes.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    st = []
    for _ in range(n):
        st.append((int(data[pos]), int(data[pos + 1])))
        pos += 2
    cand = sorted(set([l for l, r in st] + [r for l, r in st]))
    ans = None
    for k in range(1, n + 1):
        for pick in combinations(cand, k):
            if all(any(l <= p <= r for p in pick) for l, r in st):
                ans = k
                break
        if ans is not None:
            break
    out.append(str(ans))
print("\n".join(out))
