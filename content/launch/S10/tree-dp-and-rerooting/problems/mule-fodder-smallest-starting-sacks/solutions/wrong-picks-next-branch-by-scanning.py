import sys


def smallest_start(n, gift, par, eat):
    # Lists are indexed 1..n; par and eat are used from 2. Return the smallest starting load.
    gains = [[] for _ in range(n + 1)]
    losses = [[] for _ in range(n + 1)]
    for v in range(n, 0, -1):
        cost = eat[v] if v > 1 else 0
        stock = gift[v] - cost
        need = cost
        todo, ready = gains[v][:], []
        while todo:
            pick = min(todo)
            todo.remove(pick)
            ready.append(pick)
        rest = losses[v][:]
        losses[v] = []
        while rest:
            pick = max(rest)
            rest.remove(pick)
            losses[v].append(pick)
        for want, change in ready:
            need = max(need, want - stock)
            stock += change  # viz: take_gain
        for total, want, change in losses[v]:
            need = max(need, want - stock)
            stock += change  # viz: take_loss
        stock -= cost
        need = max(need, -stock)
        if v == 1:
            return need
        if stock >= 0:
            gains[par[v]].append((need, stock))  # viz: branch_gain
        else:
            losses[par[v]].append((need + stock, need, stock))  # viz: branch_loss


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    gift = [0] + d[1:n + 1]
    par = [0, 0] + d[n + 1:2 * n]
    eat = [0, 0] + d[2 * n:3 * n - 1]
    print(smallest_start(n, gift, par, eat))


main()
