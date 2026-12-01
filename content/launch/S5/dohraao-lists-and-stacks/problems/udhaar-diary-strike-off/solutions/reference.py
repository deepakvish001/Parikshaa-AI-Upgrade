import sys


def strike_off(a):
    kept = []        # amounts still on the page, oldest first: a stack
    pre = [0]        # pre[t] = sum of the first t kept lines
    where = {0: 0}   # prefix sum -> its index in pre; all prefix sums on the page are different
    strikes = 0
    for v in a:
        p = pre[-1] + v
        if p in where:
            # The kept lines after index t, together with v, add up to 0: strike them all.
            t = where[p]
            while len(pre) - 1 > t:
                del where[pre.pop()]
                kept.pop()
            strikes += 1  # viz: strike
        else:
            kept.append(v)
            pre.append(p)
            where[p] = len(pre) - 1  # viz: keep
    return strikes, kept


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    strikes, kept = strike_off([int(v) for v in data[1:1 + n]])
    print(strikes, len(kept))
    if kept:
        print(" ".join(map(str, kept)))


main()
