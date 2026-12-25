import sys


def main():
    data = sys.stdin.read().split()
    k, n, q = int(data[0]), int(data[1]), int(data[2])
    banned = data[3:3 + n]
    openings = data[3 + n:3 + n + q]
    letters = "abcd"[:k]
    states = {""}
    for p in banned:
        for i in range(1, len(p) + 1):
            states.add(p[:i])

    def dead(s):
        return any(s.endswith(p) for p in banned)

    def step(s, c):
        t = s + c
        while t not in states:
            t = t[1:]
        return t

    alive = [s for s in states if not dead(s)]
    nxt = {s: [step(s, c) for c in letters] for s in alive}
    dead_set = {s for s in states if dead(s)}
    res = {}
    t = 1
    idle = 0
    while idle < 2:
        new = {}
        for s in alive:
            if s in res:
                continue
            seen = []
            for u in nxt[s]:
                if u in dead_set:
                    seen.append(("WIN", 0))
                else:
                    seen.append(res.get(u))
            if any(v == ("LOSE", t - 1) for v in seen):
                new[s] = ("WIN", t)
            elif all(v is not None and v[0] == "WIN" for v in seen) and max(v[1] for v in seen) == t - 1:
                new[s] = ("LOSE", t)
        res.update(new)
        idle = 0 if new else idle + 1
        t += 1
    # a new length is filled only from the one just before it
    for o in openings:
        s = ""
        if o != "-":
            for c in o:
                s = step(s, c)
        if s in res:
            print(res[s][0], res[s][1])
        else:
            print("DRAW")


main()
