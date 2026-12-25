import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, p = data[0], data[1]
    lists = [data[2:2 + p], data[3 + p:]]

    def wins(s, who):
        for x in lists[who]:
            if x <= s and not wins(s - x, 1 - who):
                return True
        return False

    out = [0, 0, 0, 0]
    for s in range(1, n + 1):
        a, b = wins(s, 0), wins(s, 1)
        if a and not b:
            out[0] += 1
        elif b and not a:
            out[1] += 1
        elif a:
            out[2] += 1
        else:
            out[3] += 1
    print(*out)


main()
