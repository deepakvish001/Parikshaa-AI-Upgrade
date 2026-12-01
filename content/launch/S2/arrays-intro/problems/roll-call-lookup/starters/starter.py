import sys


def mark_of(a, r):
    # Return the mark of roll number r. Rolls start at 1, boxes of a start at 0.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [0] * n
    for i in range(n):
        a[i] = int(data[1 + i])
    q = int(data[1 + n])
    out = []
    for k in range(q):
        r = int(data[2 + n + k])
        out.append(str(mark_of(a, r)))
    sys.stdout.write("\n".join(out) + "\n")


main()
