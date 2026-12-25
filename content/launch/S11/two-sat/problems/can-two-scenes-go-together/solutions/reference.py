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

def which_wishes_work(n, notes, asks):
    # notes and asks hold (a, x, b, y) with x and y "I" or "O". Return a string of Y and N.
    tail = []
    head = []
    for a, x, b, y in notes:
        p = 2 * a - 2 + (x == "O")
        r = 2 * b - 2 + (y == "O")
        tail.append(p ^ 1)
        head.append(r)
        tail.append(r ^ 1)
        head.append(p)
    comp = components(2 * n, tail, head)
    if any(comp[2 * i] == comp[2 * i + 1] for i in range(n)):
        return "N" * len(asks)
    parts = max(comp) + 1
    after = [[] for _ in range(parts)]
    for u, v in zip(tail, head):
        after[comp[u]].append(comp[v])
    reach = [0] * parts
    for c in range(parts):
        bits = 1 << c
        for d in after[c]:
            bits |= reach[d]
        reach[c] = bits

    def forces(u, v):
        return reach[comp[u]] >> comp[v] & 1

    answers = []
    for a, x, b, y in asks:
        p = 2 * a - 2 + (x == "O")
        r = 2 * b - 2 + (y == "O")
        clash = forces(p, p ^ 1) or forces(r, r ^ 1) or forces(p, r ^ 1)  # viz: ask
        answers.append("N" if clash else "Y")
    return "".join(answers)


def main():
    data = sys.stdin.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    rows = [(int(data[i]), data[i + 1], int(data[i + 2]), data[i + 3]) for i in range(3, 3 + 4 * (m + q), 4)]
    print(which_wishes_work(n, rows[:m], rows[m:]))


main()
