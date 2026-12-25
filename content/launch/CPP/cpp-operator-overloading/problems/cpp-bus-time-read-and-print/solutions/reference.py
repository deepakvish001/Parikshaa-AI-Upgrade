import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    out = []
    for i in range(q):
        a = data[1 + 2 * i]
        b = data[2 + 2 * i]
        x = int(a[:2]) * 60 + int(a[3:])
        y = int(b[:2]) * 60 + int(b[3:])
        out.append(a + " to " + b + " " + str((y - x) % 1440))
    print("\n".join(out))


main()
