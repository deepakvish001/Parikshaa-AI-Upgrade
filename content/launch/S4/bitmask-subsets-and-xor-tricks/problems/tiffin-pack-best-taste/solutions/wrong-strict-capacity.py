import sys

# Bug: tests ws[mid] < cap instead of ws[mid] <= cap, so a pack that weighs exactly the
# capacity is thrown away, although the dabba holds it.


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    w = [int(data[2 + 2 * i]) for i in range(n)]   # weight of dish i (bit i)
    t = [int(data[3 + 2 * i]) for i in range(n)]   # taste of dish i
    full = 1 << n
    # wsum[mask], tsum[mask]: total weight and taste of the dishes in mask.
    # mask = rest + its lowest dish, and rest < mask is already done.
    wsum = [0] * full
    tsum = [0] * full
    for mask in range(1, full):
        low = mask & -mask
        i = low.bit_length() - 1
        rest = mask ^ low
        wsum[mask] = wsum[rest] + w[i]
        tsum[mask] = tsum[rest] + t[i]
    # Sort the packs by weight. Walk them from light to heavy and keep a pack
    # only when its taste beats every lighter pack: the best taste so far, a prefix maximum.
    order = sorted(range(full), key=wsum.__getitem__)
    ws = [0]   # ws[k], bs[k]: weight and taste of the k-th kept pack; the empty pack first
    bs = [0]
    for m in order:
        if tsum[m] > bs[-1]:
            ws.append(wsum[m])
            bs.append(tsum[m])
    out = []
    pos = 2 + 2 * n
    for _ in range(q):
        cap = int(data[pos])
        pos += 1
        # Closed binary search: the last k with ws[k] <= cap. ws[0] = 0 <= cap, so k >= 0.
        lo, hi, k = 0, len(ws) - 1, 0
        while lo <= hi:
            mid = (lo + hi) // 2
            if ws[mid] < cap:
                k = mid
                lo = mid + 1
            else:
                hi = mid - 1
        ans = bs[k]
        out.append(ans)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
