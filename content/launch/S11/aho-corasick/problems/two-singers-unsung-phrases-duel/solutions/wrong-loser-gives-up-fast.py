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
    soonest = [0] * size
    turns = [0] * size
    queue = [u for u in range(size) if not bad[u] and not left[u]]
    for u in queue:
        result[u], turns[u] = "LOSE 1", 1
    for v in queue:
        losing = result[v][0] == "L"
        t = turns[v] + 1
        for u in back[v]:
            if turns[u]:
                continue
            if losing:
                result[u], turns[u] = "WIN %d" % t, t  # viz: win
                queue.append(u)
            else:
                left[u] -= 1
                soonest[u] = soonest[u] or t
                if not left[u]:
                    result[u], turns[u] = "LOSE %d" % soonest[u], soonest[u]
                    queue.append(u)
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
