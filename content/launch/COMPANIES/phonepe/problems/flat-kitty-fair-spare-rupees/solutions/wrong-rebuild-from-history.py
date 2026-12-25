import sys


def main():
    q = int(sys.stdin.readline())
    members = []
    bills = []
    pays = []
    def balance(name):
        total = 0
        for payer, amount, shares, extra, alive in bills:
            if alive:
                if payer == name:
                    total += amount
                total -= shares.get(name, 0)
        for a, b, x in pays:
            total += x * ((a == name) - (b == name))
        return total
    def carried(name):
        return sum(1 for bill in bills if bill[4] and name in bill[3])
    for _ in range(q):
        w = sys.stdin.readline().split()
        if w[0] == "ADD":
            if w[1] in members:
                print("ERROR exists")
            else:
                members.append(w[1])
                print("OK")
        elif w[0] == "BILL":
            payer, amount, names = w[1], int(w[2]), w[4:]
            if payer not in members or any(n not in members for n in names):
                print("ERROR unknown")
            elif len(set(names)) != len(names):
                print("ERROR repeat")
            else:
                order = sorted(names, key=lambda n: (carried(n), members.index(n)))
                extra = order[: amount % len(names)]
                shares = {n: amount // len(names) + (n in extra) for n in names}
                bills.append([payer, amount, shares, extra, True])
                print("BILL", len(bills), *[shares[n] for n in names])
        elif w[0] == "CANCEL":
            i = int(w[1])
            if i <= len(bills) and bills[i - 1][4]:
                bills[i - 1][4] = False
                print("OK")
            else:
                print("ERROR no_bill")
        elif w[0] == "PAY":
            a, b, x = w[1], w[2], int(w[3])
            if a not in members or b not in members:
                print("ERROR unknown")
            elif a == b or -balance(a) < x or balance(b) < x:
                print("ERROR not_allowed")
            else:
                pays.append((a, b, x))
                print("OK")
        elif w[0] == "BALANCE":
            print(balance(w[1]) if w[1] in members else "ERROR unknown")
        else:
            worst, who = 0, None
            for n in members:
                v = balance(n)
                if v < worst:
                    worst, who = v, n
            print("NONE" if who is None else f"{who} {-worst}")


main()
