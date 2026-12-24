import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L = data[0], data[1]
    r = data[2:]
    found = 0
    for i in range(n):
        top = r[i]
        for j in range(i + 1, n):
            if r[j] <= r[i]:
                break
            if r[j] > top and j - i + 1 >= L:
                found += 1
            top = max(top, r[j])
    print(found)


main()
