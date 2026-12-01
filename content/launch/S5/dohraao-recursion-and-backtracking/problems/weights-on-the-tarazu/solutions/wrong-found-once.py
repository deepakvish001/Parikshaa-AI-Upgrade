import sys


def collect_sums(w, i, end, s, out):
    if i == end:
        out.append(s)
        return
    collect_sums(w, i + 1, end, s + w[i], out)
    collect_sums(w, i + 1, end, s - w[i], out)
    collect_sums(w, i + 1, end, s, out)


data = sys.stdin.buffer.read().split()
n, x = int(data[0]), int(data[1])
w = [int(v) for v in data[2:2 + n]]
mid = n // 2
left, right = [], []
collect_sums(w, 0, mid, 0, left)
collect_sums(w, mid, n, 0, right)
# Wrong: a set only says whether the needed sum is there; it adds 1 even when
# several right-half placings give that sum.
have = set(right)
total = 0
for s in left:
    if x - s in have:
        total += 1
print(total)
