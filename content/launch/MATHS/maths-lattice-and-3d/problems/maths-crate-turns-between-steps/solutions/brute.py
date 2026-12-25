import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    plan = data[2]
    at = 3
    for _ in range(q):
        l, r, x, y, z = (int(v) for v in data[at:at + 5])
        at += 5
        for i in range(l - 1, r):
            ch = plan[i]
            times = 1 if ch.isupper() else 3
            for _ in range(times):
                if ch in "Xx":
                    y, z = -z, y
                elif ch in "Yy":
                    x, z = z, -x
                else:
                    x, y = -y, x
        print(x, y, z)


main()
