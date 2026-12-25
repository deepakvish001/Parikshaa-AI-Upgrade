import sys


def components(nodes, tail, head):
    # Component number of every node; a component is numbered after all the ones it reaches.
    start = [0] * (nodes + 1)
    for u in tail:
        start[u + 1] += 1
    for u in range(nodes):
        start[u + 1] += start[u]
    fill = start[:]
    to = [0] * len(head)
    for u, v in zip(tail, head):
        to[fill[u]] = v
        fill[u] += 1
    seen = [0] * nodes
    low = [0] * nodes
    comp = [-1] * nodes
    edge = start[:]
    held = []
    timer = parts = 0
    for root in range(nodes):
        if seen[root]:
            continue
        work = [root]
        while work:
            u = work[-1]
            if not seen[u]:
                timer += 1
                seen[u] = low[u] = timer
                held.append(u)
            if edge[u] < start[u + 1]:
                v = to[edge[u]]
                edge[u] += 1
                if not seen[v]:
                    work.append(v)
                elif comp[v] < 0 and seen[v] < low[u]:
                    low[u] = seen[v]
                continue
            work.pop()
            if work and low[u] < low[work[-1]]:
                low[work[-1]] = low[u]
            if low[u] == seen[u]:
                while True:
                    w = held.pop()
                    comp[w] = parts
                    if w == u:
                        break
                parts += 1
    return comp

def duty_plan(n, blocked, rules):
    # rules holds (a, b, k) with people numbered from 1. Return the duties, or "" if there is no plan.
    allowed = {"L": "SC", "S": "LC", "C": "LS"}
    mine = [allowed[c] for c in blocked]
    tail = []
    head = []

    def implies(u, v):
        tail.append(u)
        head.append(v)

    for a, b, same in rules:  # viz: rule
        for duty in "LSC":
            x = 2 * a - 2 + mine[a - 1].index(duty) if duty in mine[a - 1] else -1
            y = 2 * b - 2 + mine[b - 1].index(duty) if duty in mine[b - 1] else -1
            if same:
                for p, q in ((x, y), (y, x)):
                    if p >= 0 and q >= 0:
                        implies(p, q)
                        implies(q ^ 1, p ^ 1)
                    elif p >= 0:
                        implies(p, p ^ 1)
            elif x >= 0 and y >= 0:
                implies(x, y ^ 1)
                implies(y, x ^ 1)
    comp = components(2 * n, tail, head)
    plan = []
    for i in range(n):
        if comp[2 * i] == comp[2 * i + 1]:
            return ""
        duty = mine[i][0] if comp[2 * i] < comp[2 * i + 1] else mine[i][1]
        plan.append(duty)  # viz: pick
    return "".join(plan)


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    blocked = data[2]
    nums = list(map(int, data[3:]))
    rules = list(zip(nums[0::3], nums[1::3], nums[2::3]))
    print(duty_plan(n, blocked, rules) or "NO")


main()
