import sys


def main():
    data = sys.stdin.buffer.read().split()
    n1, n2, n3, q = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    pos = 4
    L1 = [int(x) for x in data[pos:pos + n1]]
    pos += n1
    L2 = [int(x) for x in data[pos:pos + n2]]
    pos += n2
    L3 = [int(x) for x in data[pos:pos + n3]]
    pos += n3
    # G: every time of the 3 heats, sorted. Only these values can be an answer.
    G = sorted(L1 + L2 + L3)
    N = len(G)
    # c1[t]: how many times of heat 1 are <= G[t] (the same for heats 2 and 3), by 1 merge-like walk.
    c1 = [0] * N
    c2 = [0] * N
    c3 = [0] * N
    x1 = x2 = x3 = 0
    for t in range(N):
        v = G[t]
        while x1 < n1 and L1[x1] <= v:
            x1 += 1
        while x2 < n2 and L2[x2] <= v:
            x2 += 1
        while x3 < n3 and L3[x3] <= v:
            x3 += 1
        c1[t] = x1
        c2[t] = x2
        c3[t] = x3
    out = []
    for _ in range(q):
        p1, p2, p3, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2]), int(data[pos + 3])
        pos += 4
        # First true: the smallest t with (picked times <= G[t]) >= k.
        # Among the first p1 times of heat 1, exactly min(p1, c1[t]) are <= G[t].
        # t = N - 1 is always true (all p1 + p2 + p3 >= k picked times are <= the largest time), so it is the default.
        lo = 0
        hi = N - 1
        ans = N - 1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            have = (p1 if c1[mid] > p1 else c1[mid]) + (p2 if c2[mid] > p2 else c2[mid]) + (p3 if c3[mid] > p3 else c3[mid])
            if have >= k:   # viz: probe
                ans = mid
                hi = mid - 1
            else:
                lo = mid + 1
        out.append(G[ans])   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
