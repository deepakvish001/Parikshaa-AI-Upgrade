import sys


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    names, weights = [], []
    for line in lines[1:n + 1]:
        parts = line.split()
        names.append(parts[0])
        weights.append(tuple(map(int, parts[1:])))
    out = []

    def show(i):
        out.append(names[i] + " " + " ".join(map(str, weights[i])))

    for line in lines[n + 1:n + 1 + q]:
        cmd, i, *rest = line.split()
        i = int(i) - 1
        if cmd == "C":
            j = int(rest[0]) - 1
            names[j], weights[j] = names[i], weights[i]
        elif cmd == "S":
            j = int(rest[0]) - 1
            names[i], names[j] = names[j], names[i]
            weights[i], weights[j] = weights[j], weights[i]
        elif cmd == "R":
            names[i] = rest[0]
        elif cmd == "W":
            k, v = int(rest[0]) - 1, int(rest[1])
            weights[i] = weights[i][:k] + (v,) + weights[i][k + 1:]
        else:
            show(i)
    for i in range(n):
        show(i)
    print("\n".join(out))


main()
