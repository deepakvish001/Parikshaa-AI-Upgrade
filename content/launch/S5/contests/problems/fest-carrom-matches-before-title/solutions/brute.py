import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for q in range(data[0]):
        n, p = data[1 + 2 * q], data[2 + 2 * q]
        row = list(range(1, n + 1))
        played = 0
        while len(row) > 1:
            after = []
            for i in range(0, len(row) - 1, 2):
                a, b = row[i], row[i + 1]
                if a == p or b == p:
                    played += 1
                    after.append(p)
                else:
                    after.append(a)
            if len(row) % 2 == 1:
                after.append(row[-1])
            row = after
        print(played)


main()
