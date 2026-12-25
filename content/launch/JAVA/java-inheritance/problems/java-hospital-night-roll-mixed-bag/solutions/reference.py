import sys


def points(part):
    k = part[0]
    if k == "N":
        return 3 * int(part[1])
    if k == "S":
        return 3 * int(part[1]) + 10 * int(part[2])
    if k == "D":
        s = int(part[2])
        return 50 + 20 * s if part[1] == "1" else 5 * s
    if k == "I":
        return max(int(part[1]), 0)
    if k == "W":
        return 2 * len(part[1])
    return 1 if k == "P" else 0


def main():
    data = sys.stdin.read().split("\n")
    n, q = map(int, data[0].split())
    vals = [points(data[i].split()) for i in range(1, n + 1)]
    total = sum(vals)
    out = []
    for line in data[n + 1:n + q + 1]:
        part = line.split()
        if part[0] == "t":
            out.append(str(total))
        elif part[0] == "p":
            out.append(str(vals[int(part[1]) - 1]))
        else:
            i = int(part[1]) - 1
            new = points(part[2:])
            total += new - vals[i]
            vals[i] = new
    print("\n".join(out))


main()
