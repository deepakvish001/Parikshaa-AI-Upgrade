def shift(card, spread):
    return sum(i * ord(c) for i, c in enumerate(card, 1)) % (spread + 1)


q = int(input())
life, spread = map(int, input().split())
log, last_sweep, swept_at = [], -1, []
for step in range(q - 1):
    w = input().split()
    now = int(w[1])
    if w[0] == "put":
        log.append((step, w[2], int(w[3]), now + life + shift(w[2], spread)))
    elif w[0] == "get":
        mine = [e for e in log if e[1] == w[2]]
        good = mine and now < mine[-1][3]
        print(w[2], mine[-1][2] if good else "miss")
    else:
        dead = []
        for card in sorted({e[1] for e in log}):
            when, _, _, end = [e for e in log if e[1] == card][-1]
            told = any(s > when and t >= end for s, t in swept_at)
            if end <= now and not told:
                dead.append((end, card))
        swept_at.append((step, now))
        print("swept", *([c for _, c in sorted(dead)] or ["nothing"]))
