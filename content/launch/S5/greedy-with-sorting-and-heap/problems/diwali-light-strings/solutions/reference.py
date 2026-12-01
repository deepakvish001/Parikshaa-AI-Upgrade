import sys


def strings_needed(xs, length):
    # Greedy check on sorted positions: start a string at the first dark house and stretch it
    # as far as it goes; the next house past its end starts the next string.
    count = 1
    start = xs[0]
    for v in xs:
        if v > start + length:
            count += 1
            start = v
    return count


def shortest_string(pos, k):
    # Binary search on the length: a longer string never needs more strings.
    xs = sorted(pos)
    lo, hi = 0, xs[-1] - xs[0]
    while lo < hi:
        mid = (lo + hi) // 2
        need = strings_needed(xs, mid)
        if need <= k:
            hi = mid  # viz: yes
        else:
            lo = mid + 1  # viz: no
    return lo


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    p = 1
    out = []
    for _ in range(t):
        n, k = int(data[p]), int(data[p + 1])
        p += 2
        pos = [int(x) for x in data[p:p + n]]
        p += n
        out.append(str(shortest_string(pos, k)))
    sys.stdout.write("\n".join(out) + "\n")


main()
