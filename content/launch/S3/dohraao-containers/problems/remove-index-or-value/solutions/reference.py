import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    # A plain Python list keeps the order and the repeats. pop(i) removes by position;
    # a.index(x) finds the FIRST copy of a value, and pop removes only that one copy.
    a = [int(t) for t in data[2:2 + n]]
    pos = 2 + n
    missed = 0
    for k in range(q):
        op, x = data[pos], int(data[pos + 1])
        pos += 2
        if op == b"drop-at":
            i = x - 1                     # positions in the input start at 1
            a.pop(i)                                                           # viz: at
        else:
            i = a.index(x) if x in a else -1
            if i >= 0:
                a.pop(i)                                                       # viz: value
            else:
                missed += 1                                                    # viz: miss
    sys.stdout.write((" ".join(map(str, a)) if a else "EMPTY") + "\n")


main()
