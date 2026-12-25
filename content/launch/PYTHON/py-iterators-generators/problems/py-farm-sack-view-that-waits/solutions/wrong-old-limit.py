import sys


def view(sacks, box):
    low = box[0]
    return (w for w in sacks if w >= low)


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
