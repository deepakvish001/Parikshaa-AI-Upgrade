import sys


def game_results(k, words, openings):
    kids, bad = [{}], [False]
    for word in words:
        u = 0
        for ch in word:
            c = ord(ch) - 97
            if c not in kids[u]:
                kids[u][c] = len(kids)
                kids.append({})
                bad.append(False)
            u = kids[u][c]
        bad[u] = True
    size = len(kids)
    go = [[0] * k for _ in range(size)]
    fail = [0] * size
    order = [0]
    for u in order:
        if u:
            go[u] = go[fail[u]][:]
            bad[u] = bad[u] or bad[fail[u]]
        for c, v in kids[u].items():
            fail[v] = go[fail[u]][c] if u else 0
            go[u][c] = v
            order.append(v)
    back = [[] for _ in range(size)]
    left = [0] * size
    for u in range(size):
        if not bad[u]:
            for v in go[u]:
                if not bad[v]:
                    left[u] += 1
                    back[v].append(u)
    result = ["FOREVER"] * size
    turns = [0] * size
    d, changed = 0, True
    while changed:
        d += 1
        changed = False
        for u in range(size):
            if bad[u] or turns[u]:
                continue
            moves = [v for v in go[u] if not bad[v]]
            if any(result[v][0] == "L" and turns[v] == d - 1 for v in moves):
                result[u], turns[u], changed = "WIN %d" % d, d, True
            elif all(result[v][0] == "W" and turns[v] < d for v in moves):
                result[u], turns[u], changed = "LOSE %d" % d, d, True
    answers = []
    for tune in openings:
        u = 0
        for ch in tune:
            u = go[u][ord(ch) - 97]
        answers.append(result[u])
    return answers


def main():
    data = sys.stdin.read().split()
    k, m = int(data[0]), int(data[1])
    print("\n".join(game_results(k, data[3:3 + m], data[3 + m:])))


main()
