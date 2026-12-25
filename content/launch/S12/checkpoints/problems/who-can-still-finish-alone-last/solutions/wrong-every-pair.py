import sys


def main():
    data = sys.stdin.read().split()
    n, u = int(data[0]), int(data[1])
    v = [int(x) for x in data[2:]]
    total = 0
    for i in range(n):
        need = 0
        for j in range(n):
            if j != i and v[j] <= v[i]:
                need += v[i] + 1 - v[j]
        if need <= u:
            total += 1
    print(total)


main()
