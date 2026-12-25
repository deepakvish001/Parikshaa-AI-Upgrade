import sys


def main():
    import sys
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    ks = []
    for i in range(n):
        t, name, s = lines[1 + i].split()
        ks.append({"t": t, "name": name, "sold": 0, "left": int(s)})

    def run(x, m, k):
        if m == "report":
            return "%s sold %d left %d" % (x["name"], x["sold"], x["left"])
        if m == "sell":
            if k <= x["left"]:
                x["left"] -= k
                x["sold"] += k
                text = "sold %d left %d" % (k, x["left"])
            else:
                text = "only %d left" % x["left"]
            return ("VIP " if x["t"] == "P" else "") + text
        if k <= x["sold"]:
            x["sold"] -= k
            x["left"] += k
            return "back %d left %d" % (k, x["left"])
        return "only %d sold" % x["sold"]

    buttons = []
    for row in lines[1 + n:1 + n + q]:
        w = row.split()
        if w[0] == "take":
            buttons.append((ks[int(w[1]) - 1], w[2]))
        elif w[0] == "press":
            x, m = buttons[int(w[1]) - 1]
            print(run(x, m, int(w[2])))
        elif w[0] == "borrow":
            x, m = buttons[int(w[1]) - 1]
            print(run(x, m, int(w[3])))
        elif w[0] == "direct":
            print(run(ks[int(w[1]) - 1], w[2], int(w[3])))
        else:
            x = ks[int(w[1]) - 1]
            print("; ".join(run(x, "sell", int(k)) for k in w[3:]))


main()
