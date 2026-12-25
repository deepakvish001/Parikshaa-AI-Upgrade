import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [0]
    for x in data[1:n + 1]:
        p.append(p[-1] + int(x))
    total = 0
    for i in range(1, n - 1):
        for j in range(i + 1, n):
            if p[i] <= p[j] - p[i] <= p[n] - p[j]:
                total += 1
    print(total)


main()
