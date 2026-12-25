import sys


def screen_time(keys, words):
    kids, ends = [{}], []
    for word in words:
        u = 0
        for ch in word:
            c = ord(ch) - 97
            if c not in kids[u]:
                kids[u][c] = len(kids)
                kids.append({})
            u = kids[u][c]
        ends.append(u)
    go = [0] * (26 * len(kids))
    fail = [0] * len(kids)
    order = [0]
    for u in order:
        if u:
            go[26 * u:26 * u + 26] = go[26 * fail[u]:26 * fail[u] + 26]
        for c, v in kids[u].items():
            fail[v] = go[26 * fail[u] + c] if u else 0
            go[26 * u + c] = v
            order.append(v)
    lived = [0] * len(kids)
    board, born = [0], [0]
    for t, key in enumerate(keys):
        if key == "<":
            if len(board) > 1:
                lived[board.pop()] += t - born.pop()  # viz: erase
        else:
            u, c = board[-1], ord(key) - 97
            while u and c not in kids[u]:
                u = fail[u]
            board.append(kids[u].get(c, 0))
            born.append(t)  # viz: type
    for i in range(1, len(board)):
        lived[board[i]] += len(keys) - born[i]
    for u in reversed(order[1:]):
        lived[fail[u]] += lived[u]
    return [lived[e] for e in ends]


def main():
    data = sys.stdin.read().split()
    keys, words = data[2], data[3:]
    print(*screen_time(keys, words))


main()
