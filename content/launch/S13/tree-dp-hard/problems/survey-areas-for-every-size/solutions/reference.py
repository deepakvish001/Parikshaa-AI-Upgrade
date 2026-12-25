import sys


def survey_areas(n, up):
    # up[i] for i = 2..n. Return a list of n pairs (paid teams, size of the mouth area).
    size = [0] + [1] * n
    big = [0] * (n + 1)
    kids = [[] for _ in range(n + 1)]
    for v in range(n, 1, -1):
        p = up[v]
        size[p] += size[v]
        kids[p].append(v)
        if size[v] > size[big[p]]:
            big[p] = v
    off = [None] * (n + 1)
    teams = [None] * (n + 1)
    for top in range(n, 0, -1):
        if top > 1 and big[up[top]] == top:
            continue
        chain = [top]
        while big[chain[-1]]:
            chain.append(big[chain[-1]])
        m = size[top]
        # For K up to grown, the carried number is grown + low[K]. due[t]: the K to look at when grown reaches t.
        low = [0] * (m + 1)
        paid = [0] * (m + 1)
        due = [None] * (m + 1)
        grown = 0
        for v in reversed(chain):
            old = grown
            grown = size[v]
            for u in kids[v]:
                if u != big[v]:
                    k = 0
                    for x, y in zip(off[u], teams[u]):
                        low[k] += x
                        paid[k] += y
                        k += 1
                    off[u] = teams[u] = None
            if v > 1:
                for t in range(old + 1, grown + 1):
                    if due[t] is not None:
                        for k in due[t]:
                            at = k - low[k]
                            if at <= grown:
                                paid[k] += 1
                                low[k] = -grown
                                at = grown + k
                            if at <= m:
                                if due[at] is None:
                                    due[at] = [k]
                                else:
                                    due[at].append(k)
                        due[t] = None
                    paid[t] = 1
                    low[t] = -grown
                    at = grown + t
                    if at <= m:
                        if due[at] is None:
                            due[at] = [t]
                        else:
                            due[at].append(t)
            teams[v] = paid  # viz: done
        off[top] = low
    return [(teams[1][k], off[1][k] + n) for k in range(1, n + 1)]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    up = [0, 0] + data[1:]
    print("\n".join(f"{x} {y}" for x, y in survey_areas(n, up)))


main()
