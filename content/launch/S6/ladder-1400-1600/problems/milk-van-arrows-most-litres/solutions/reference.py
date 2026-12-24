import sys


def best_start(n, nxt, milk):
    # nxt[i] and milk[i] belong to village i, for i = 1..n. Return (village, litres).
    into = [0] * (n + 1)
    for i in range(1, n + 1):
        into[nxt[i]] += 1
    order = [i for i in range(1, n + 1) if into[i] == 0]
    for a in order:
        into[nxt[a]] -= 1
        if into[nxt[a]] == 0:
            order.append(nxt[a])
    total = [0] * (n + 1)
    for s in range(1, n + 1):
        if into[s] > 0:
            loop = []
            at = s
            while into[at] > 0:
                into[at] = 0
                loop.append(at)
                at = nxt[at]
            whole = sum(milk[v] for v in loop)
            for v in loop:
                total[v] = whole  # viz: loop
    for a in reversed(order):
        total[a] = milk[a] + total[nxt[a]]  # viz: tail
    best = 1
    for i in range(2, n + 1):
        if total[i] > total[best]:
            best = i
    return best, total[best]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nxt = [0] + [int(x) for x in data[1:n + 1]]
    milk = [0] + [int(x) for x in data[n + 1:]]
    print(*best_start(n, nxt, milk))


main()
