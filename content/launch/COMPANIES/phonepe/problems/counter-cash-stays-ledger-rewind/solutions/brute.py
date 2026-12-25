import sys


def main():
    data = iter(sys.stdin.read().split())
    n, q = int(next(data)), int(next(data))
    bal = [0] * (n + 1)
    sends = []
    state = []
    log = []
    marks = []
    for _ in range(q):
        c = next(data)
        if c == "CASH":
            a, x = int(next(data)), int(next(data))
            bal[a] += x
            print(bal[a])
        elif c == "SEND":
            a, b, x = int(next(data)), int(next(data)), int(next(data))
            if a == b:
                print("ERROR same_account")
            elif bal[a] < x:
                print("ERROR low_balance")
            else:
                bal[a] -= x
                bal[b] += x
                sends.append((a, b, x))
                state.append("done")
                log.append(("send", len(sends) - 1))
                print("OK", len(sends))
        elif c == "REVERSE":
            i = int(next(data)) - 1
            if i >= len(sends) or state[i] != "done":
                print("ERROR no_transfer")
            else:
                a, b, x = sends[i]
                if bal[b] < x:
                    print("ERROR low_balance")
                else:
                    bal[b] -= x
                    bal[a] += x
                    state[i] = "reversed"
                    log.append(("reverse", i))
                    print("OK")
        elif c in ("MARK", "BACK", "DROP"):
            name = next(data)
            if c == "MARK":
                marks.append((name, len(log)))
                print("OK")
                continue
            at = len(marks) - 1
            while at >= 0 and marks[at][0] != name:
                at -= 1
            if at < 0:
                print("ERROR no_mark")
            elif c == "DROP":
                del marks[at:]
                print("OK")
            else:
                length = marks[at][1]
                del marks[at + 1:]
                undone = 0
                while len(log) > length:
                    kind, i = log.pop()
                    a, b, x = sends[i]
                    if kind == "send":
                        bal[a] += x
                        bal[b] -= x
                        state[i] = "gone"
                    else:
                        bal[b] += x
                        bal[a] -= x
                        state[i] = "done"
                    undone += 1
                print("OK", undone)
        elif c == "BALANCE":
            print(bal[int(next(data))])
        else:
            best = 1
            for a in range(2, n + 1):
                if bal[a] > bal[best]:
                    best = a
            print(best, bal[best])


main()
