import sys


def main():
    t = sys.stdin.read().split()
    i = 1
    boards = []

    def get(b, k):
        row = boards[b - 1]
        return row[k - 1] if k <= len(row) else None

    for _ in range(int(t[0])):
        c = t[i]
        if c == "add":
            boards.append([p.strip("_") for p in t[i + 1].split("|")])
            print(len(boards[-1]))
            i += 2
        elif c == "show":
            x = get(int(t[i + 1]), int(t[i + 2]))
            print("missing" if x is None else "[" + x + "]")
            i += 3
        else:
            x = get(int(t[i + 1]), int(t[i + 2]))
            y = get(int(t[i + 3]), int(t[i + 4]))
            print("yes" if x is not None and x == y else "no")
            i += 5


main()
