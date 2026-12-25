import sys


def lamp_days(n, tunnels, miners):
    # tunnels[d - 1] = (u, v) of day d, miners holds (a, b). Return the list of answers.
    m, q = len(tunnels), len(miners)
    lo, hi = [1] * q, [m + 1] * q  # day m + 1 means never
    while True:
        due = [[] for _ in range(m + 1)]
        busy = False
        for j in range(q):
            if lo[j] < hi[j]:
                due[(lo[j] + hi[j]) // 2].append(j)
                busy = True
        if not busy:
            break
        up = list(range(n + 1))
        side = [0] * (n + 1)  # 1: on the other side than up[x]
        many = [1] * (n + 1)
        odd = [False] * (n + 1)  # the group of this root has an odd round trip
        for day, (u, v) in enumerate(tunnels, 1):
            p = 1
            while up[u] != u:
                p ^= side[u]
                u = up[u]
            while up[v] != v:
                p ^= side[v]
                v = up[v]
            if u == v:
                if p == 1:
                    odd = [True] * (n + 1)
            else:
                if many[u] > many[v]:
                    u, v = v, u
                up[u] = v
                side[u] = p
                many[v] += many[u]
                if odd[u]:
                    odd[v] = True
            for j in due[day]:
                a, b = miners[j]
                p = 0
                while up[a] != a:
                    p ^= side[a]
                    a = up[a]
                while up[b] != b:
                    p ^= side[b]
                    b = up[b]
                good = a == b and (p == 1 or odd[a])  # viz: check
                if good:
                    hi[j] = day
                else:
                    lo[j] = day + 1
    return [day if day <= m else -1 for day in lo]


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, q = data[:3]
    end = 3 + 2 * m
    tunnels = list(zip(data[3:end:2], data[4:end:2]))
    miners = list(zip(data[end::2], data[end + 1::2]))
    print("\n".join(map(str, lamp_days(n, tunnels, miners))))


main()
