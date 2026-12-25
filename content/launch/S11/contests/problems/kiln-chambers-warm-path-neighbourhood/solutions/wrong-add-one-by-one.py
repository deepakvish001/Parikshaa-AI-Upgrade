import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    par = [0, 0] + data[2:n + 1]
    near = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        near[i].append(par[i])
        near[par[i]].append(i)
    heat = [0] * (n + 1)
    at = n + 1
    for _ in range(q):
        if data[at] == 2:
            w = data[at + 1]
            print(heat[w] + sum(heat[y] for y in near[w]))
            at += 2
            continue
        u, v, x = data[at + 1:at + 4]
        at += 4
        above = []
        a = u
        while a:
            above.append(a)
            a = par[a]
        chain = set(above)
        b = v
        while b not in chain:
            heat[b] += x
            b = par[b]
        for a in above:
            heat[a] += x
            if a == b:
                break


main()
