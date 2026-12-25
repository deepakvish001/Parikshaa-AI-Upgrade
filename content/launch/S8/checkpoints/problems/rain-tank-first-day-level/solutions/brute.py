import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    change = data[2:2 + n]
    out = []
    for x in data[2 + n:]:
        balance = 0
        found = -1
        for day in range(n):
            balance += change[day]
            if balance >= x:
                found = day + 1
                break
        out.append(found)
    print(*out)


main()
