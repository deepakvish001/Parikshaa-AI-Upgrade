import sys


def next_tag(tag, k, words):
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
    n = len(tag)
    back = [[] for _ in range(size)]
    left = [0] * size
    for u in range(size):
        if not bad[u]:
            for v in go[u]:
                if not bad[v]:
                    left[u] += 1
                    back[v].append(u)
    room = [n] * size  # safe letters that can still follow; n means enough for any tag
    best = [0] * size
    ready = [u for u in range(size) if not bad[u] and not left[u]]
    for v in ready:
        room[v] = best[v]
        for u in back[v]:
            best[u] = max(best[u], room[v] + 1)
            left[u] -= 1
            if not left[u]:
                ready.append(u)
    seen = [0]
    for ch in tag:
        v = go[seen[-1]][ord(ch) - 97]
        if bad[v]:
            break
        seen.append(v)  # viz: walk
    for i in range(min(len(seen), n) - 1, -1, -1):
        rest = n - i - 1
        for c in range(ord(tag[i]) - 96, k):
            u = go[seen[i]][c]
            if not bad[u] and room[u] >= rest:
                made = [tag[:i], chr(97 + c)]  # viz: change
                while rest:
                    rest -= 1
                    for d in range(k):
                        v = go[u][d]
                        if not bad[v] and room[v] >= rest:
                            u = v
                            made.append(chr(97 + d))  # viz: fill
                            break
                return "".join(made)
    return "NONE"


def main():
    data = sys.stdin.read().split()
    print(next_tag(data[3], int(data[1]), data[4:]))


main()
