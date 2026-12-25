import sys


def longest_plan(m, a):
    mod = 1000000007
    size = 1 << m
    count = [0] * size
    for x in a:
        count[x] += 1
    ln = [0] * size
    tw = [0] * size
    for v in range(size):
        if count[v]:
            length, ways = 0, 1
            s = v
            while s:
                s = (s - 1) & v
                if ln[s] > length:
                    length, ways = ln[s], tw[s]
                elif ln[s] == length and length:
                    ways += tw[s]
            ln[v] = length + 1
            tw[v] = ways * count[v] % mod
    top = max(ln)
    return top, sum(w for l, w in zip(ln, tw) if l == top) % mod
    lengths = [[0] * size for _ in range(m)]
    totals = [[0] * size for _ in range(m)]
    bits = [(i, 1 << i, lengths[i], totals[i]) for i in range(m)]
    length = ways = 0
    for v in range(size):
        length = ways = 0
        if count[v]:
            for i, bit, ln, tw in bits:
                if v & bit:
                    got = ln[v ^ bit]
                    if got > length:
                        length, ways = got, tw[v ^ bit]
                    elif got == length:
                        ways += tw[v ^ bit]
            ways = (ways if length else 1) * count[v] % mod  # viz: end
            length += 1
        for i, bit, ln, tw in bits:
            ln[v] = length
            tw[v] = ways
            if v & bit:
                got = ln[v ^ bit]
                if got > length:
                    length, ways = got, tw[v ^ bit]
                elif got == length:
                    ways = (ways + tw[v ^ bit]) % mod
    return length, ways % mod


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*longest_plan(data[1], data[2:]))


main()
