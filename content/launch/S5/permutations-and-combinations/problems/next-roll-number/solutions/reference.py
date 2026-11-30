import sys


def next_order(a):
    n = len(a)
    # 1. Pivot: walk from the right while the values do not go up. The tail after i is non-increasing.
    i = n - 2
    while i >= 0 and a[i] >= a[i + 1]:
        i -= 1  # viz: scan
    if i >= 0:
        # 2. Swap the pivot with the rightmost value that is bigger than it
        #    (in a non-increasing tail that is the smallest bigger value).
        j = n - 1
        while a[j] <= a[i]:
            j -= 1
        a[i], a[j] = a[j], a[i]  # viz: swap
    # 3. Reverse the tail after i, so it becomes as small as possible (increasing).
    #    With no pivot (i = -1) this reverses the whole array: the smallest order, the wrap.
    lo, hi = i + 1, n - 1
    while lo < hi:
        a[lo], a[hi] = a[hi], a[lo]  # viz: rev
        lo += 1
        hi -= 1
    found = i >= 0  # viz: done
    return found


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        found = next_order(a)
        out.append(("next " if found else "wrapped ") + " ".join(map(str, a)))
    sys.stdout.write("\n".join(out) + "\n")


main()
