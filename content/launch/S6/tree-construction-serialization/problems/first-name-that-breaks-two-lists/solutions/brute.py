import sys


sys.setrecursionlimit(10000)
data = [int(x) for x in sys.stdin.read().split()]
n = data[0]
asha = data[1 : n + 1]
where = {w: i for i, w in enumerate(data[n + 1 :])}
p = [where[w] for w in asha]


def fits(seq, lo, hi):
    if not seq:
        return True
    head = seq[0]
    if not lo <= head <= hi:
        return False
    cut = 1 + head - lo
    return fits(seq[1:cut], lo, head - 1) and fits(seq[cut:], head + 1, hi)


answer = 0
for k in range(1, n + 1):
    if not fits(p[:k], 0, n - 1):
        answer = k
        break
print(answer)
