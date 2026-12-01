import sys


def snake(k, s):
    # TODO: write s in a snake over k rows (down, then up, then down ...), then read the rows
    # from top to bottom and return what you read.
    return ""


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    res = []
    for i in range(t):
        k, s = int(data[1 + 2 * i]), data[2 + 2 * i]
        res.append(snake(k, s))
    sys.stdout.write("\n".join(res) + "\n")


main()
