import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    w = [int(x) for x in data[1:]]
    total = sum(w)
    gaps = []
    for mask in range(1 << n):
        raju = sum(w[i] for i in range(n) if mask >> i & 1)
        gaps.append(abs(total - raju - raju))
    print(min(gaps))


main()
