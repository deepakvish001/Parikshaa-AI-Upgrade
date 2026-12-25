import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    line = [(i + 1, int(data[2 + i])) for i in range(n)]
    number = n
    at = 2 + n
    for _ in range(q):
        kind, x = data[at], int(data[at + 1])
        at += 2
        if kind == "J":
            number += 1
            line.append((number, x))
        elif kind == "L":
            line = [cab for cab in line if cab[0] != x]
        else:
            for i, cab in enumerate(line):
                if cab[1] >= x:
                    print(cab[0], i)
                    line.pop(i)
                    line.append(cab)
                    break
            else:
                print(-1)


main()
