import sys


def main():
    import sys
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, limit = int(data[pos]), int(data[pos + 1])
        pos += 2
        rows = []
        for i in range(n):
            rows.append((data[pos], data[pos + 1], int(data[pos + 2])))
            pos += 3
        any_row = False
        for name, room, late in rows:
            mates = [v for _, r, v in rows if r == room]
            if len(mates) >= 2 and sum(mates) >= limit:
                print(name, room, late)
                any_row = True
        if not any_row:
            print("none")


main()
