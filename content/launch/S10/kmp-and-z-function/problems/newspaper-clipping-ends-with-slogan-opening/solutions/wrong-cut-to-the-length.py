import sys


def clipping_openings(p, t, queries):
    # queries is a list of (l, r), 1-based. Return a list of lengths.
    m = len(p)
    pi = [0] * (m + 1)
    k = 0
    for i in range(1, m):
        while k > 0 and p[i] != p[k]:
            k = pi[k]
        if p[i] == p[k]:
            k += 1
        pi[i + 1] = k
    state = []
    k = 0
    for ch in t:
        if k == m:
            k = pi[k]
        while k > 0 and ch != p[k]:
            k = pi[k]
        if ch == p[k]:
            k += 1
        state.append(k)
    out = []
    for l, r in queries:
        lim = r - l + 1
        k = state[r - 1]  # viz: ask
        k = min(k, lim)
        while k > lim:
            d = k - pi[k]
            if 2 * d <= k:
                low = d + k % d
                if lim >= low:
                    k -= (k - lim + d - 1) // d * d
                else:
                    k = pi[low]
            else:
                k = pi[k]
        out.append(k)
    return out


def main():
    data = sys.stdin.read().split()
    p, t, q = data[0], data[1], int(data[2])
    queries = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(q)]
    print(*clipping_openings(p, t, queries))


main()
