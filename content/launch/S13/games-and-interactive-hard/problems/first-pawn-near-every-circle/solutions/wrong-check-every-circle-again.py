import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    near = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        near[v].append(data[v - 1])
        near[data[v - 1]].append(v)
    answer = 0
    for v in range(1, n + 1):
        order, above = [v], [0] * (n + 1)
        for u in order:
            for w in near[u]:
                if w != above[u]:
                    above[w] = u
                    order.append(w)
        short = [0] * (n + 1)
        ok = True
        for u in reversed(order[1:]):
            if short[u] > 1:
                ok = False
                break
            if short[u] == 0:
                short[above[u]] += 1
        answer += ok
    print(answer)


main()
