import sys


def main():
    data = sys.stdin.read().split()
    n, p, q, r = map(int, data[:4])
    queue = data[4]
    fair = 0
    for start in range(n):
        s = a = g = 0
        for end in range(start, n):
            if queue[end] == "S":
                s += 1
            elif queue[end] == "A":
                a += 1
            else:
                g += 1
            if s > 0 and a * p == s * q and g * p == s * r:
                fair += 1
    print(fair)


main()
