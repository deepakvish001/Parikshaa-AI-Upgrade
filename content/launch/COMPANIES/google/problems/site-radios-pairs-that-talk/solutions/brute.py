import sys


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    radios = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            gap = abs(radios[i][0] - radios[j][0])
            if gap >= d and gap <= radios[i][1] and gap <= radios[j][1]:
                total += 1
    print(total)


main()
