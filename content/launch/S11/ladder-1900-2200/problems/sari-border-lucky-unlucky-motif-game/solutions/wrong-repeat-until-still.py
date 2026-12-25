import sys


def border_game(k, kinds, motifs):
    # kinds[i] is "L" or "U" for motifs[i]. Return ("FIRST", t), ("SECOND", t) or ("DRAW", 0).
    nxt = [[0] * k]
    bad = [False]
    good = [False]
    for kind, word in zip(kinds, motifs):
        u = 0
        for ch in word:
            c = ord(ch) - 97
            if not nxt[u][c]:
                nxt[u][c] = len(nxt)
                nxt.append([0] * k)
                bad.append(False)
                good.append(False)
            u = nxt[u][c]
        if kind == "U":
            bad[u] = True
        else:
            good[u] = True
    size = len(nxt)
    fail = [0] * size
    order = [0]
    for u in order:
        for c in range(k):
            v = nxt[u][c]
            back = nxt[fail[u]][c] if u else 0
            if v:
                fail[v] = back
                bad[v] = bad[v] or bad[back]
                good[v] = good[v] or good[back]
                order.append(v)
            else:
                nxt[u][c] = back

    result = [0] * size  # 1: the weaver to move wins, -1: loses
    length = [0] * size
    left = [0] * size
    before = [[] for _ in range(size)]
    queue = []
    for u in range(size):
        if bad[u] or good[u]:
            continue
        for v in nxt[u]:
            if bad[v]:
                continue
            if good[v]:
                result[u] = 1
            else:
                left[u] += 1
                before[v].append(u)
        if result[u] == 1 or left[u] == 0:
            if result[u] == 0:
                result[u] = -1
            length[u] = 1
            queue.append(u)
    head = 0
    turn = 1
    changed = True
    while changed:
        changed = False
        turn += 1
        fresh = []
        for u in range(size):
            if result[u] or bad[u] or good[u]:
                continue
            kids = [v for v in nxt[u] if not bad[v]]
            if any(result[v] == -1 for v in kids):
                fresh.append((u, 1))
            elif all(result[v] == 1 for v in kids):
                fresh.append((u, -1))
        for u, value in fresh:
            result[u] = value
            length[u] = turn
            changed = True
    while head < 0:
        v = queue[head]  # viz: settle
        head += 1
        for u in before[v]:
            if result[u]:
                continue
            if result[v] == 1:
                left[u] -= 1
                if left[u]:
                    continue
            result[u] = -result[v]
            length[u] = length[v] + 1
            queue.append(u)
    if result[0] == 0:
        return "DRAW", 0
    return ("FIRST" if result[0] == 1 else "SECOND"), length[0]


def main():
    data = sys.stdin.read().split()
    k = int(data[0])
    winner, t = border_game(k, data[2::2], data[3::2])
    print(winner if winner == "DRAW" else f"{winner} {t}")


main()
