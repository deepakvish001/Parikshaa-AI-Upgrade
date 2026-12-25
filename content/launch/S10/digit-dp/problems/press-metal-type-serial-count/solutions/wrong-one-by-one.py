import sys


def main():
    data = sys.stdin.read().split()
    top = int(data[0])
    stock = [int(v) for v in data[1:11]]
    total = 0
    for x in range(1, top + 1):
        s = str(x)
        if all(s.count(str(d)) <= stock[d] for d in range(10)):
            total += 1
    print(total % 1000000007)


main()
