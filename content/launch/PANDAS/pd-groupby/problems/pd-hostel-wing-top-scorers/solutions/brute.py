import sys


def main():
    import sys
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        rows = []
        for i in range(n):
            rows.append((data[pos], int(data[pos + 1]), int(data[pos + 2])))
            pos += 3
        for wing in sorted(set(r[0] for r in rows)):
            mine = [(-p, roll) for w, roll, p in rows if w == wing]
            mine.sort()
            for minus, roll in mine[:k]:
                print(wing, roll, -minus)


main()
