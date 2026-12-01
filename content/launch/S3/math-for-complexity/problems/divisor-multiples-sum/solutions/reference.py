import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [0] * (n + 1)
    for i in range(1, n + 1):
        a[i] = int(data[i])
    b = [0] * (n + 1)
    # House i sends a[i] to i, 2i, 3i, ...: n/1 + n/2 + ... + n/n steps, about n ln n.
    for i in range(1, n + 1):
        for j in range(i, n + 1, i):
            b[j] += a[i]               # viz: add
    line = " ".join(map(str, b[1:]))   # viz: done
    sys.stdout.write(line + "\n")


main()
