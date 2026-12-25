import sys


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    plates = [lines[1 + k].split() + [] for k in range(n)]
    count = [0] * n
    base = 40
    for k in range(q):
        w = lines[1 + n + k].split()
        if w[0] == "base":
            base = int(w[1])
            continue
        if w[0] == "specials":
            print(len([p for p in plates if p[0] != "p"]))
            continue
        i = int(w[1]) - 1
        p = plates[i]
        price = base
        tag = p[1]
        for value in p[2:]:
            price += int(value)
        if p[0] != "p":
            tag += "+"
        if p[0] == "f":
            tag += "!"
        if w[0] == "serve":
            count[i] += 1
            print(price)
        else:
            print(tag, price, count[i])


main()
