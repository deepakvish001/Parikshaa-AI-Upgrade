import sys


def main():
    data = sys.stdin.read().split()
    k, m = int(data[0]), int(data[1])
    words, openings = data[3:3 + m], data[3 + m:]
    keys = {""}
    for word in words:
        for i in range(len(word)):
            keys.add(word[:i])

    def banned(tune):
        return any(tune.endswith(word) for word in words)

    def shrink(tune):
        while tune not in keys:
            tune = tune[1:]
        return tune

    keys = [t for t in keys if not any(word in t for word in words)]
    moves = {t: [shrink(t + c) for c in "abcdef"[:k] if not banned(t + c)] for t in keys}
    win, lose = {}, {}
    d = 0
    changed = True
    while changed:
        d += 1
        changed = False
        new_win, new_lose = [], []
        for t in keys:
            if t in win or t in lose:
                continue
            if any(lose.get(v) == d - 1 for v in moves[t]):
                new_win.append(t)
            elif all(v in win for v in moves[t]) and max([win[v] for v in moves[t]], default=0) == d - 1:
                new_lose.append(t)
        for t in new_win:
            win[t] = d
        for t in new_lose:
            lose[t] = d
        changed = bool(new_win or new_lose)
    for tune in openings:
        t = shrink(tune)
        if t in win:
            print("WIN", win[t])
        elif t in lose:
            print("LOSE", lose[t])
        else:
            print("FOREVER")


main()
