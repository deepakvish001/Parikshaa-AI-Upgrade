import sys


def cut_to_one(prints):
    done = []
    for row in prints:
        squares = 0.0
        for x in row:
            squares += x * x
        if squares == 0:
            done.append([0.0 for _ in row])
        else:
            length = squares ** 0.5
            done.append([x / length for x in row])
    return done


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        prints = []
        for _ in range(n):
            prints.append([float(x) for x in data[at:at + d]])
            at += d
        for row in cut_to_one(prints):
            out.append(" ".join("%.6f" % x for x in row))
    print("\n".join(out))


main()
