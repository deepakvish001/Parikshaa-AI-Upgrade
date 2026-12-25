import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2:n + 1]]
    at = n + 1
    for _ in range(q):
        k, m = int(data[at]), int(data[at + 1])
        at += 2
        dark = [int(x) for x in data[at:at + k]]
        at += k
        lit = [int(x) for x in data[at:at + m]]
        at += m

        def below(pole, line):
            while pole > 1:
                if pole == line:
                    return True
                pole = parent[pole]
            return False

        total = 0
        for line in range(2, n + 1):
            if all(below(d, line) for d in dark) and not any(below(x, line) for x in lit):
                total += 1
        print(total)


main()
