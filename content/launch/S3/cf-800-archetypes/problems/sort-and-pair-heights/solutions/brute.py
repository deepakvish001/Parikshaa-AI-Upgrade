import sys

# Try every way to split the 2n dancers into pairs: the first dancer left over takes
# each possible partner in turn. For 2n = 10 that is 945 pairings.


def best(h):
    if not h:
        return 0
    first, rest = h[0], h[1:]
    ans = None
    for j in range(len(rest)):
        d = abs(first - rest[j])
        sub = best(rest[:j] + rest[j + 1:])
        cur = max(d, sub)
        if ans is None or cur < ans:
            ans = cur
    return ans


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        h = [int(x) for x in data[pos + 1:pos + 1 + 2 * n]]
        pos += 1 + 2 * n
        if n > 5:
            sys.exit("brute: n is too big")
        out.append(str(best(h)))
    print("\n".join(out))


main()
