import sys


def main():
    lines = sys.stdin.read().split("\n")
    opened = []
    book = []
    pays = []

    def total(u, kind):
        return sum(x[2] for x in book if x[0] == u and x[1] == kind)

    def find(p):
        for x in book:
            if x[1] == "pay" and x[3] == p:
                return x
        return None

    for i in range(1, int(lines[0]) + 1):
        w = lines[i].split()
        cmd, v = w[0], [int(x) for x in w[1:]]
        if cmd == "OPEN":
            if v[0] in opened:
                print("ERR USER_EXISTS")
            else:
                opened.append(v[0])
                print("OK")
        elif cmd == "PAY":
            p, u, a = v
            if find(p) is not None:
                print("ERR PAYMENT_EXISTS")
            elif u not in opened:
                print("ERR NO_USER")
            elif total(u, "cash") + total(u, "gift") < a:
                print("ERR LOW_BALANCE")
            else:
                g = min(a, total(u, "gift"))
                c = a - g
                book.append((u, "gift", -g))
                book.append((u, "cash", -c))
                book.append((u, "pay", a, p, g, c))
                print("OK", g, c)
        elif cmd == "REFUND":
            p, a = v
            row = find(p)
            if row is None:
                print("ERR NO_PAYMENT")
                continue
            u, _, amount, _, g0, c0 = row
            back = [x for x in pays if x[0] == p]
            done_g = sum(x[1] for x in back)
            done_c = sum(x[2] for x in back)
            if done_g + done_c + a > amount:
                print("ERR TOO_MUCH")
                continue
            c = min(a, c0 - done_c)
            g = a - c
            pays.append((p, g, c))
            book.append((u, "gift", g))
            book.append((u, "cash", c))
            print("OK", g, c)
        elif cmd == "SEND":
            u, t, a = v
            if u not in opened or t not in opened:
                print("ERR NO_USER")
            elif u == t:
                print("ERR SAME_USER")
            elif total(u, "cash") < a:
                print("ERR LOW_BALANCE")
            else:
                book.append((u, "cash", -a))
                book.append((t, "cash", a))
                print("OK")
        elif v[0] not in opened:
            print("ERR NO_USER")
        elif cmd == "BALANCE":
            print(total(v[0], "cash"), total(v[0], "gift"))
        else:
            book.append((v[0], "cash" if cmd == "ADD" else "gift", v[1]))
            print("OK")


main()
