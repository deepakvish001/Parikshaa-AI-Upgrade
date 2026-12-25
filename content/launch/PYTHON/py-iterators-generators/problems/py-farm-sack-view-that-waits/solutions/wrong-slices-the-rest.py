import sys


def view(sacks, box):
    def walk():
        at = 0
        while True:
            rest = sacks[at:]
            if not rest:
                return
            at += 1
            if rest[0] >= box[0]:
                yield rest[0]
    return walk()


def main():
    words = iter(sys.stdin.read().split())
    n, q, low = int(next(words)), int(next(words)), int(next(words))
    sacks = [int(next(words)) for _ in range(n)]
    box = [low]
    looker = view(sacks, box)
    for _ in range(q):
        command = next(words)
        if command == "add":
            sacks.append(int(next(words)))
        elif command == "limit":
            box[0] = int(next(words))
        else:
            print(next(looker, -1))


main()
