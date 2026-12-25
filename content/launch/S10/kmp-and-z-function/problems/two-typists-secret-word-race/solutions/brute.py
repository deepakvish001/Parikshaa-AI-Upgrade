import sys


def main():
    a, b, x, y = sys.stdin.read().split()
    keys = [x, y]
    keep = max(len(a), len(b)) - 1

    def step(tail, c):
        word = tail + c
        if word.endswith(a):
            return 0
        if word.endswith(b):
            return 1
        return word[max(0, len(word) - keep):]

    seen = {("", 0)}
    todo = [("", 0)]
    moves = {}
    while todo:
        tail, t = todo.pop()
        moves[(tail, t)] = []
        for c in keys[t]:
            nxt = step(tail, c)
            if not isinstance(nxt, int):
                nxt = (nxt, 1 - t)
                if nxt not in seen:
                    seen.add(nxt)
                    todo.append(nxt)
            moves[(tail, t)].append(nxt)
    done = {0: 0, 1: 1}
    length = {0: 0, 1: 0}
    rounds = 0
    while True:
        rounds += 1
        new = []
        for node, out in moves.items():
            if node in done:
                continue
            me = node[1]
            if any(done.get(v) == me for v in out):
                new.append((node, me))
            elif all(done.get(v) == 1 - me for v in out):
                new.append((node, 1 - me))
        if not new:
            break
        for node, w in new:
            done[node] = w
            length[node] = rounds
    start = ("", 0)
    if start in done:
        print(["Meena", "Raju"][done[start]], length[start])
    else:
        print("Draw")


main()
