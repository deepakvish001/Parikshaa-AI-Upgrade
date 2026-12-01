import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    par = [0] + [int(x) for x in data[2:2 + n]]
    out = []
    p = 2 + n
    for _ in range(m):
        t = int(data[p])
        if t == 2:
            p += 1
            res = 0  # TODO: the number of open records
        else:
            v = int(data[p + 1])
            p += 2
            res = 0  # TODO: t == 1 closes v and its subtree; t == 3 counts the open children of v
        out.append(str(res))
    sys.stdout.write("\n".join(out) + "\n")


main()
