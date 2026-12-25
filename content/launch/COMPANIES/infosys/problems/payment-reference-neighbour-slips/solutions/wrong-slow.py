import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    codes = data[2:]
    total = 0
    for j in range(n):
        for i in range(max(0, j - k), j):
            a, b = codes[i], codes[j]
            if len(a) != len(b):
                continue
            diff = [p for p in range(len(a)) if a[p] != b[p]]
            if len(diff) == 2 and diff[1] == diff[0] + 1 and a[diff[0]] == b[diff[1]] and a[diff[1]] == b[diff[0]]:
                total += 1
    print(total)


main()
