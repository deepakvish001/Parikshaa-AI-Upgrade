import sys


def main():
    t = iter(sys.stdin.read().split())
    n, q = int(next(t)), int(next(t))
    cards = []
    for _ in range(n):
        k = int(next(t))
        cards.append([int(next(t)) for _ in range(k)])
    held = n
    for _ in range(q):
        c = next(t)
        i = int(next(t)) - 1
        p = x = 0
        if c in ("try", "edit"):
            p = int(next(t)) - 1
            x = int(next(t))
        if cards[i] is None:
            print("no")
        elif c == "try":
            copy = list(cards[i])
            copy[p] += x
            print(sum(copy), sum(cards[i]), held + 1)
        elif c == "dup":
            cards.append(list(cards[i]))
            held += 1
            print(len(cards), held)
        elif c == "edit":
            cards[i][p] += x
            print(sum(cards[i]))
        else:
            cards[i] = None
            held -= 1
            print(held)


main()
