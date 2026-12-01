import sys
from collections import Counter


# Wrong: a weight may go on the right pan or stay in the box, but never on the dal pan.
# So 100 g of dal against a 200 g weight, with a 100 g weight next to the dal, is missed.
def collect_sums(w, i, end, s, out):
    if i == end:
        out.append(s)
        return
    collect_sums(w, i + 1, end, s + w[i], out)
    collect_sums(w, i + 1, end, s, out)


data = sys.stdin.buffer.read().split()
n, x = int(data[0]), int(data[1])
w = [int(v) for v in data[2:2 + n]]
mid = n // 2
left, right = [], []
collect_sums(w, 0, mid, 0, left)
collect_sums(w, mid, n, 0, right)
times = Counter(right)
print(sum(times.get(x - s, 0) for s in left))
