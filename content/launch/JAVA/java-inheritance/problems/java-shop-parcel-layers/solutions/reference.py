import sys


def main():
    lines = sys.stdin.read().split("\n")
    for i in range(1, int(lines[0]) + 1):
        v = list(map(int, lines[i].split()))
        kind, cost, weight = v[0], v[1], v[2]
        label = "item"
        if kind >= 1:
            cost, weight, label = cost + 15, weight + 200, label + "+box"
        if kind >= 2:
            cost, weight, label = cost + cost // 10 + v[3], weight + 50, label + "+gift"
        if kind == 3:
            blocks = weight // 500 + (1 if weight % 500 else 0)
            cost, label = cost + blocks * v[4], label + "+post"
        print(label, cost, weight)


main()
