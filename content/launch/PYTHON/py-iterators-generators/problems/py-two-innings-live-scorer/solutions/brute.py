import sys


def state(log):
    runs = sum(1 if e == "wd" else 0 if e == "W" else int(e) for e in log)
    wickets = log.count("W")
    crease = [1, 2]
    balls = 0
    fresh = 3
    for e in log:
        if e == "wd":
            continue
        balls += 1
        if e == "W":
            crease[0] = fresh
            fresh += 1
        elif e in ("1", "3", "5"):
            crease.reverse()
        if balls in range(6, balls + 1, 6):
            crease.reverse()
    return runs, wickets, balls, crease[0]


def innings(overs, target):
    log = []
    while True:
        r, w, b, s = state(log)
        if log:
            if r >= target:
                return "WIN %d/%d %d" % (r, w, b)
            if w >= 10 or b >= overs * 6:
                return "%s %d/%d %d" % ("TIE" if r + 1 == target else "LOSS", r, w, b)
        log.append((yield "%d/%d %d %d" % (r, w, b, s)))


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    rules = [tuple(map(int, lines[i].split())) for i in (1, 2)]
    games = {}
    for m in (1, 2):
        games[str(m)] = innings(*rules[m - 1])
        next(games[str(m)])
    for line in lines[3:3 + q]:
        m, e = line.split()
        if e == "new":
            games[m] = innings(*rules[int(m) - 1])
            print(next(games[m]))
        else:
            try:
                print(games[m].send(e))
            except StopIteration as done:
                print("closed" if done.value is None else done.value)


main()
