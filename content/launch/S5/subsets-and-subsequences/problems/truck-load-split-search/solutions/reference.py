import sys
from bisect import bisect_right

sys.setrecursionlimit(10000)


def list_sums(w, i, end, s, out):
    # Pick / not-pick over the items w[i..end-1]: append the sum of every choice to out.
    if i == end:
        out.append(s)  # viz: half
        return
    list_sums(w, i + 1, end, s + w[i], out)
    list_sums(w, i + 1, end, s, out)


def best_load(w, W):
    n = len(w)
    mid = n // 2
    first, second = [], []
    list_sums(w, 0, mid, 0, first)
    list_sums(w, mid, n, 0, second)
    second.sort()
    best = 0
    for x in first:
        if x > W:
            continue
        # The largest y in second with x + y <= W. second[0] is 0 (the empty choice),
        # so it always exists once x <= W.
        y = second[bisect_right(second, W - x) - 1]
        if x + y > best:
            best = x + y  # viz: best
    return best


def main():
    data = sys.stdin.buffer.read().split()
    n, W = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + n]]
    sys.stdout.write(str(best_load(w, W)) + "\n")


main()
