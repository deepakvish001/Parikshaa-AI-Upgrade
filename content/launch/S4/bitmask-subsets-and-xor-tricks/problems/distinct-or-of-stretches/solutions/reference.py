import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    seen = set()   # every different OR found so far
    cur = []       # the different ORs of the stretches that end at day r, smallest first
    for r in range(n):
        v = a[r]
        nxt = [v]   # the stretch of day r alone
        for x in cur:
            y = x | v   # a stretch that ended at day r - 1, now 1 day longer
            if y != nxt[-1]:
                nxt.append(y)
        cur = nxt
        seen.update(cur)   # viz: end
    print(len(seen))


main()
