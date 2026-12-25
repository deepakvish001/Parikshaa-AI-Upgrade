import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c = data[0], data[1]
    files = [data[2 + 3 * i:5 + 3 * i] for i in range(n)]
    total = []
    for i in range(n):
        v, r, w = files[i]
        before = [total[j] - c * abs(r - files[j][1]) for j in range(i) if files[j][0] <= v]
        total.append(w + max([0] + before))
    print(max(total))


main()
