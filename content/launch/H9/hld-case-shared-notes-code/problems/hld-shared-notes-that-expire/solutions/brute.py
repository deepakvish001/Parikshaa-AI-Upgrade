q = int(input())
rows = []       # [name, text, end, views allowed, views used]


def alive(now):
    return [r for r in rows if now < r[2] and (r[3] == 0 or r[4] < r[3])]


for _ in range(q):
    words = input().split()
    now = int(words[1])
    living = alive(now)
    if words[0] == "sweep":
        texts = {r[1] for r in living}
        print(len(texts), sum(len(t) for t in texts))
        continue
    mine = [r for r in living if r[0] == words[2]]
    if words[0] == "add":
        if not mine:
            rows.append([words[2], words[3], now + int(words[4]), int(words[5]), 0])
        print("busy" if mine else "added")
    elif not mine:
        print("none")
    elif words[0] == "keep":
        mine[0][2] = now + int(words[3])
        print("kept")
    else:
        mine[0][4] += 1
        print(mine[0][1])
