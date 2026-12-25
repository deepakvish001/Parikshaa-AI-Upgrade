import sys


def bell_duel(k, banned, openings):
    # Return one string per opening: "WIN t", "LOSE t" or "DRAW". The empty opening is "-".
    go = [[0] * k]
    child = [[-1] * k]
    end = [False]
    for p in banned:
        s = 0
        for c in p:
            x = ord(c) - 97
            if child[s][x] < 0:
                child[s][x] = len(child)
                child.append([-1] * k)
                go.append([0] * k)
                end.append(False)
            s = child[s][x]
        end[s] = True
    fail = [0] * len(child)
    order = [0]
    for s in order:
        end[s] = end[s] or end[fail[s]]
        for x in range(k):
            t = child[s][x]
            back = go[fail[s]][x] if s else 0
            if t < 0:
                go[s][x] = back
            else:
                go[s][x] = t
                fail[t] = back
                order.append(t)
    size = len(child)
    before = [[] for _ in range(size)]
    for s in range(size):
        if not end[s]:
            for t in go[s]:
                before[t].append(s)
    result = [0] * size
    strikes = [0] * size
    left = [k] * size
    queue = [s for s in range(size) if end[s]]
    for s in queue:
        result[s] = 1
    changed = True
    while changed:
        changed = False
        new = []
        for s in range(size):
            if result[s]:
                continue
            values = [(result[t], strikes[t]) for t in go[s]]
            lose = [d for r, d in values if r < 0]
            if lose:
                new.append((s, 1, min(lose) + 1))
            elif all(r > 0 for r, d in values):
                new.append((s, -1, max(d for r, d in values) + 1))
        for s, r, d in new:
            result[s], strikes[s] = r, d
            changed = True
    answers = []
    for o in openings:
        s = 0
        if o != "-":
            for c in o:
                s = go[s][ord(c) - 97]
        if result[s] == 0:
            answers.append("DRAW")
        else:
            answers.append(("WIN " if result[s] > 0 else "LOSE ") + str(strikes[s]))
    return answers


def main():
    data = sys.stdin.read().split()
    k, n, q = int(data[0]), int(data[1]), int(data[2])
    print("\n".join(bell_duel(k, data[3:3 + n], data[3 + n:3 + n + q])))


main()
