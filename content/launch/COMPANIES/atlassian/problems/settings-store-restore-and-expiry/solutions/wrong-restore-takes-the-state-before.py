import sys


def run_store(commands):
    # commands[i] is (name, a, b, c) of command i + 1. Return the printed answers as strings.
    q = len(commands)
    children = [[] for _ in range(q + 1)]
    for i in range(1, q + 1):
        name, a = commands[i - 1][0], commands[i - 1][1]
        children[max(a - 1, 0) if name == "RESTORE" else i - 1].append(i)
    fen = [0] * (q + 2)
    store = {}
    answers = [None] * (q + 1)

    def add(at, d):
        while at <= q + 1:
            fen[at] += d
            at += at & -at

    stack = [(0, None)]
    while stack:
        node, undo = stack.pop()
        if node < 0:
            key, old = undo
            add(store[key][1], -1)
            if old is None:
                del store[key]
            else:
                store[key] = old
                add(old[1], 1)
            continue
        if node > 0:
            name, a, b, c = commands[node - 1]
            if name == "SET":
                old = store.get(a)
                if old is not None:
                    add(old[1], -1)
                store[a] = (b, min(node + c, q + 1))
                add(store[a][1], 1)  # viz: set
                stack.append((-1, (a, old)))
            elif name == "GET":
                hit = store.get(a)
                answers[node] = str(hit[0]) if hit and hit[1] > node else "NONE"  # viz: get
            elif name == "COUNT":
                gone, at = 0, node
                while at > 0:
                    gone += fen[at]
                    at &= at - 1
                answers[node] = str(len(store) - gone)  # viz: count
        for child in children[node]:
            stack.append((child, None))
    return [x for x in answers if x is not None]


def main():
    data = iter(sys.stdin.read().split())
    q = int(next(data))
    commands = []
    for _ in range(q):
        name = next(data)
        need = {"SET": 3, "RESTORE": 1, "GET": 1, "COUNT": 0}[name]
        args = [int(next(data)) for _ in range(need)] + [0] * (3 - need)
        commands.append((name, *args))
    print("\n".join(run_store(commands)))


main()
