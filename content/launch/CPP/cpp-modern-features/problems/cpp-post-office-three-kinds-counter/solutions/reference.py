import sys


def read(t, i):
    if t[i] == "L":
        return ("L", int(t[i + 1])), i + 2
    if t[i] == "P":
        return ("P", int(t[i + 1]), int(t[i + 2])), i + 3
    return ("M", int(t[i + 1])), i + 2


def fee(x):
    if x[0] == "L":
        return 5 + 2 * ((x[1] + 19) // 20)
    if x[0] == "P":
        return 40 * ((x[1] + 499) // 500) + 25 * x[2]
    if x[0] == "M":
        return max(5, (x[1] + 99) // 100)
    return x[1]


def main():
    t = sys.stdin.read().split()
    n, q = int(t[0]), int(t[1])
    i = 2
    trays = []
    for _ in range(n):
        item, i = read(t, i)
        trays.append(item)
    for _ in range(q):
        c = t[i]
        i += 1
        if c == "total":
            print(sum(fee(x) for x in trays))
            continue
        k = int(t[i]) - 1
        i += 1
        if c == "fee":
            print(fee(trays[k]))
        elif c == "back":
            if trays[k][0] != "R":
                trays[k] = ("R", (fee(trays[k]) + 1) // 2)
            print(fee(trays[k]))
        else:
            trays[k], i = read(t, i)
    print("returned", sum(1 for x in trays if x[0] == "R"))


main()
