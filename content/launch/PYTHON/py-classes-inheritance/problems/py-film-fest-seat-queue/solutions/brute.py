import sys

d = sys.stdin.read().split("\n")
n, q = map(int, d[0].split())
screens = [tuple(map(int, row.split())) for row in d[1:n + 1]]
all_b = []
moves = []
print("abstract ok")


def free(s):
    return screens[s][0] - sum(x["k"] for x in all_b if x["s"] == s and x["st"] == "CONFIRMED")


def cost(name, price, k):
    if name == "regular":
        return price * k
    if name == "student":
        return (price * k) // 2
    return 0


def line_of(s):
    return [x for x in all_b if x["s"] == s and x["st"] == "WAITING"]


def confirm(x):
    x["st"] = "CONFIRMED"
    x["paid"] = cost(x["pass"], screens[x["s"]][1], x["k"])
    moves.append(x["paid"])


for row in d[n + 1:n + 1 + q]:
    p = row.split()
    c = p[0]
    if c == "book":
        s, name, k = int(p[1]) - 1, p[2], int(p[3])
        top = {"regular": 1000000, "student": 4, "crew": 2}[name]
        if k > top or k > screens[s][0]:
            print("not allowed")
            continue
        x = {"id": len(all_b) + 1, "s": s, "pass": name, "k": k, "st": "WAITING", "paid": 0}
        ok = not line_of(s) and free(s) >= k
        all_b.append(x)
        if ok:
            confirm(x)
            print(x["id"], "confirmed", x["paid"])
        else:
            print(x["id"], "waiting")
    elif c == "cancel":
        b = int(p[1])
        if b > len(all_b) or all_b[b - 1]["st"] == "CANCELLED":
            print("no booking")
            continue
        x = all_b[b - 1]
        if x["st"] == "CONFIRMED":
            r = x["paid"] - 10 * x["k"]
            if r < 0:
                r = 0
            x["paid"] -= r
            moves.append(-r)
            print("refund", r)
        else:
            print("removed")
        x["st"] = "CANCELLED"
        for y in line_of(x["s"]):
            if y["k"] > free(x["s"]):
                break
            confirm(y)
            print("promoted", y["id"], y["paid"])
    elif c == "info":
        b = int(p[1])
        if b > len(all_b):
            print("no booking")
        else:
            print(all_b[b - 1]["st"], all_b[b - 1]["paid"])
    elif c == "show":
        s = int(p[1]) - 1
        print("free", free(s), "waiting", len(line_of(s)))
    else:
        print(sum(moves))
