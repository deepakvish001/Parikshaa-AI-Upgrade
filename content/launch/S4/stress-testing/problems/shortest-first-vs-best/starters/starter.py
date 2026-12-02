import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    slots = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    g = 0      # TODO: how many slots Raju's shortest-first rule books
    best = 0   # TODO: the most slots any plan can book
    sys.stdout.write("%d %d\n%s\n" % (g, best, "YES" if g == best else "NO"))


main()
