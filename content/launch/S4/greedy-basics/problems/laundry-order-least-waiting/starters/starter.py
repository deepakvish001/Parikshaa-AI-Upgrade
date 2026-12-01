import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    t = [int(x) for x in data[1:1 + 2 * n:2]]
    w = [int(x) for x in data[2:2 + 2 * n:2]]
    order = list(range(n))
    total = 0
    # TODO: choose the order with the least total waiting and add up the total
    sys.stdout.write(str(total) + "\n" + " ".join(str(j + 1) for j in order) + "\n")


main()
