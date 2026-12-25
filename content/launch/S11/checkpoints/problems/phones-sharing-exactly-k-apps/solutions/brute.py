import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[0], data[1], data[2]
    phones = data[3:]
    out = []
    for i in range(n):
        total = 0
        for j in range(n):
            if i != j and bin(phones[i] & phones[j]).count("1") == k:
                total += 1
        out.append(total)
    print(*out)


main()
