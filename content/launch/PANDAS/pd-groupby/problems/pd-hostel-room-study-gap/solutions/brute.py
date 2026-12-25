import sys


def main():
    import sys
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n = int(data[pos])
        pos += 1
        rows = []
        for i in range(n):
            rows.append((data[pos], data[pos + 1], int(data[pos + 2])))
            pos += 3
        for name, room, hours in rows:
            mates = [h for _, r, h in rows if r == room]
            flag = "YES" if hours * len(mates) > sum(mates) else "NO"
            print(name, max(mates) - hours, flag)


main()
