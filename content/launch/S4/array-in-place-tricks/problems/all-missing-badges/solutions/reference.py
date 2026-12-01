import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # Number v owns index v - 1. Seeing v makes a[v - 1] negative: "v is on some badge".
    # A cell may already be negative, so read the number with abs() and never flip it back.
    missing = []
    for i in range(n):
        v = abs(a[i])
        if a[v - 1] > 0:
            a[v - 1] = -a[v - 1]  # viz: mark
    # A cell that is still positive was never marked: its number i + 1 is on no badge.
    for i in range(n):
        if a[i] > 0:
            missing.append(i + 1)  # viz: missing
    sys.stdout.write((" ".join(map(str, missing)) if missing else "NONE") + "\n")


main()
