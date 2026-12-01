import sys


def last_position(a, x):
    # Walk from the back: the first match we meet there is the last one in the list.
    for i in range(len(a) - 1, -1, -1):
        if a[i] == x:  # viz: check
            return i + 1  # viz: found
    return -1  # viz: missing


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    out = []
    for k in range(q):
        x = int(data[2 + n + k])
        out.append(str(last_position(a, x)))
    sys.stdout.write("\n".join(out) + "\n")


main()
