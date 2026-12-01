import sys
from collections import Counter


def collect_sums(w, i, end, s, out):
    # s is (right pan) - (dal pan) for the weights before i in this half.
    if i == end:
        out.append(s)  # viz: leaf
        return
    collect_sums(w, i + 1, end, s + w[i], out)  # weight i on the right pan
    collect_sums(w, i + 1, end, s - w[i], out)  # weight i on the dal pan
    collect_sums(w, i + 1, end, s, out)  # weight i stays in the box


def count_ways(w, x):
    n = len(w)
    mid = n // 2
    left = []
    right = []
    collect_sums(w, 0, mid, 0, left)
    collect_sums(w, mid, n, 0, right)
    # The scale balances when (left half part) + (right half part) = x.
    times = Counter(right)
    total = 0
    for s in left:
        need = x - s
        found = times.get(need, 0)
        total += found  # viz: match
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    x = int(data[1])
    w = [int(v) for v in data[2:2 + n]]
    print(count_ways(w, x))


main()
