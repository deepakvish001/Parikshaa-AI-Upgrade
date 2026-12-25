import sys


def best_joy(joy):
    # Wrong: keeps only the best total so far and the one booth it ended on.
    total, last = 0, -1
    for row in joy:
        total, last = max((total + row[j], j) for j in range(3) if j != last)
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(best_joy([data[1 + 3 * i:4 + 3 * i] for i in range(data[0])]))


main()
