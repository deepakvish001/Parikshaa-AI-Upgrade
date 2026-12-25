import sys


def main():
    words = iter(sys.stdin.read().split())
    tables = {}

    def get(t):
        return tables.setdefault(t, [0, 0, "none", 0])

    def due(t):
        food, top, word, x = get(t)
        if word == "flat":
            off = x if food >= 3 * x else 0
        elif word == "percent":
            off = min(150, food * x // 100)
        elif word == "star":
            off = top * x // 100
        else:
            off = 0
        left = food - off
        return left + left // 20

    for _ in range(int(next(words))):
        cmd = next(words)
        t = int(next(words))
        if cmd == "add":
            price = int(next(words))
            table = get(t)
            table[0] += price
            table[1] = max(table[1], price)
        elif cmd == "offer":
            word, x = next(words), int(next(words))
            if word in ("none", "flat", "percent", "star"):
                get(t)[2:] = [word, x]
                print("ok")
            else:
                print("bad offer")
        elif cmd == "due":
            print(due(t))
        elif cmd == "close":
            print("paid", due(t))
            del tables[t]
        else:
            b = int(next(words))
            first, second = due(t), due(b)
            if first == second:
                print(min(t, b))
            else:
                print(t if first > second else b)


main()
