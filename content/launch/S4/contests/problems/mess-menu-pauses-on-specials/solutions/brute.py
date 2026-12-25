import sys


def main():
    data = sys.stdin.read().split()
    m, s, t = int(data[0]), int(data[1]), int(data[2])
    for q in range(t):
        l, r, x = (int(v) for v in data[3 + 3 * q:6 + 3 * q])
        due, seen = 1, 0
        for day in range(1, r + 1):
            if day % s == 0:
                continue
            if day >= l and due == x:
                seen += 1
            due = 1 if due == m else due + 1
        print(seen)


main()
