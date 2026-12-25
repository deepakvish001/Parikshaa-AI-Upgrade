import sys


def main():
    data = sys.stdin.read().split("\n")
    q = int(data[0])
    base = {"O": 10, "E": 10}
    own = 25
    book = {"O": [0], "E": [0]}
    out = []
    for line in data[1:q + 1]:
        p = line.split()
        if p[0] == "v":
            o, s, w = p[1], p[2], int(p[3])
            cost = w * base[o]
            if s != "P":
                cost += 2 * int(p[4])
            if o == "E":
                cost += w * own
            if s == "F":
                cost += 30
            book[o].append(book[o][-1] + cost)
            out.append(str(cost))
        elif p[0] == "r":
            base[p[1]] = int(p[2])
        elif p[0] == "x":
            own = int(p[1])
        elif p[0] == "l":
            sums = book[p[1]]
            k = min(int(p[2]), len(sums) - 1)
            out.append(str(sums[-1] - sums[len(sums) - 1 - k]))
        else:
            out.append(f"510 {500 + base['O']} 100 {100 + own}")
    print("\n".join(out))


main()
