import sys


def main():
    d = sys.stdin.read().split()
    a, b, c, e = map(int, d[:4])
    n, q = int(d[4]), int(d[5])
    ages = [int(x) for x in d[6:6 + n]]
    i = 6 + n
    for _ in range(q):
        cmd = d[i]
        i += 1
        if cmd == "board":
            ages.append(int(d[i]))
            i += 1
            print(len(ages))
        elif cmd == "in":
            print(sum(a <= x <= b for x in ages))
        elif cmd == "out":
            print(sum(not a <= x <= b for x in ages))
        elif cmd == "both":
            print(sum(a <= x <= b and c <= x <= e for x in ages))
        else:
            print(sum(a <= x <= b or c <= x <= e for x in ages))


main()
