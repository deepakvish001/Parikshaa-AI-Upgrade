q = int(input())
servers, lease = [int(x) for x in input().split()]
history = []  # (key, "run", now) and (key, "end", n, answer), in the order in which they count
closed = set()


def begin(now, key):
    mine = [h for h in history if h[0] == key]
    runs = [h for h in mine if h[1] == "run"]
    for h in mine:
        if h[1] == "end" and h[3] != "fail":
            return "done " + h[3]
    if runs and mine[-1][1] == "run" and now < runs[-1][2] + lease:
        return "wait"
    history.append((key, "run", now))
    return "run " + str(len(runs) + 1)


for _ in range(q - 1):
    w = input().split()
    now, key = int(w[1]), w[2]
    if w[0] == "begin":
        print(w[3], begin(now, key))
    elif w[0] == "race":
        second = begin(now, key)
        print(w[3], begin(now, key))
        print(w[4], second)
    else:
        n = int(w[3])
        runs = len([h for h in history if h[0] == key and h[1] == "run"])
        if n > runs or (key, n) in closed:
            continue
        closed.add((key, n))
        other = ""
        if w[0] == "late" and n == runs:
            other = begin(now, key)
            runs = len([h for h in history if h[0] == key and h[1] == "run"])
        if n == runs:
            history.append((key, "end", n, w[4]))
        print("kept" if n == runs else "too late")
        if w[0] == "late":
            print(w[5], other or begin(now, key))
