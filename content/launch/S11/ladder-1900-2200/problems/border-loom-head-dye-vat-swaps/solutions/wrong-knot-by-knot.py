import sys


def main():
    data = sys.stdin.read().split()
    n, q, s = int(data[0]), int(data[1]), int(data[2])
    table = [data[3 + 3 * i:6 + 3 * i] for i in range(s)]
    at = 3 + 3 * s
    border = list(data[at])
    at += 1
    for _ in range(q):
        kind, l, r, last = data[at:at + 4]
        at += 4
        l, r = int(l), int(r)
        if kind == "1":
            for i in range(l - 1, r):
                border[i] = last["RGB".index(border[i])]
        else:
            x = int(last)
            for i in range(l - 1, r):
                x = int(table[x]["RGB".index(border[i])])
            print(x)


main()
