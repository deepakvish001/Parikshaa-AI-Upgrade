import sys


def swap_at(a, i, j):
    # Wrong: no temporary. After the first line box i already holds a[j],
    # so the second line copies that same value back and both boxes end up equal.
    a[i] = a[j]
    a[j] = a[i]


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    q = int(data[1 + n])
    pos = 2 + n
    for _ in range(q):
        i, j = int(data[pos]), int(data[pos + 1])
        pos += 2
        swap_at(a, i - 1, j - 1)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
