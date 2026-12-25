import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    runs = [int(x) for x in data[1:]]
    most = 1
    for mask in range(1 << (n - 1)):
        sums, here = [], 0
        for i in range(n):
            here += runs[i]
            if i == n - 1 or mask >> i & 1:
                sums.append(here)
                here = 0
        if sums == sums[::-1]:
            most = max(most, len(sums))
    print(n - most)


main()
