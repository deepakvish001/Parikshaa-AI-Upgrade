import sys
from bisect import bisect_left


def meeting_junctions(n, q, par, w, v, u):
    size = [1] * (n + 1)
    for i in range(n, 1, -1):
        size[par[i]] += size[i]
    tin = [0] * (n + 1)
    free = [1] * (n + 1)
    order = [1] * n
    for i in range(2, n + 1):
        tin[i] = free[par[i]]
        free[par[i]] += size[i]
        free[i] = tin[i] + 1
        order[tin[i]] = i
    pref = [0] * (n + 1)
    for t in range(n):
        pref[t + 1] = pref[t] + w[order[t]]
    up = [par]
    for _ in range(n.bit_length() - 1):
        last = up[-1]
        up.append([last[last[i]] for i in range(n + 1)])

    answers = []
    for k in range(q):
        top, shut = v[k], u[k]
        lost = pref[tin[shut] + size[shut]] - pref[tin[shut]] if shut else 0
        total = pref[tin[top] + size[top]] - pref[tin[top]] - lost
        if total == 0:
            answers.append(top)
            continue
        target = pref[tin[top]] + (total + 1) // 2
        if shut and target > pref[tin[shut]]:
            target += lost
        x = order[bisect_left(pref, target) - 1]

        def small(a):
            held = pref[tin[a] + size[a]] - pref[tin[a]]
            if shut and tin[a] <= tin[shut] < tin[a] + size[a]:
                held -= lost
            return 2 * held < total

        if small(x):
            for row in reversed(up):
                a = row[x]
                if a and small(a):
                    x = a
            x = par[x]  # viz: climb
        answers.append(x)  # viz: done
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    par = [0, 0] + data[2:n + 1]
    w = [0] + data[n + 1:2 * n + 1]
    v = data[2 * n + 1::2]
    u = data[2 * n + 2::2]
    print("\n".join(map(str, meeting_junctions(n, q, par, w, v, u))))


main()
