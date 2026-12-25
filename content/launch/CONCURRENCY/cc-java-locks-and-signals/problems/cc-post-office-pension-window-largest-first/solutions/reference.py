import sys


def main():
    data = sys.stdin.read().split("\n")
    cash, q = map(int, data[0].split())
    waiting = []
    ident = 0
    for i in range(q):
        kind, value = data[1 + i].split()
        value = int(value)
        if kind == "W":
            ident += 1
            waiting.append((ident, value))
        else:
            cash += value
        paid = []
        while True:
            fit = [p for p in waiting if p[1] <= cash]
            if not fit:
                break
            pick = min(fit, key=lambda p: (-p[1], p[0]))
            waiting.remove(pick)
            cash -= pick[1]
            paid.append(pick[0])
        print("paid", " ".join(map(str, paid)) if paid else "none", "waiting", len(waiting))


main()
