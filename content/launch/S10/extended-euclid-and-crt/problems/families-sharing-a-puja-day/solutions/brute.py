import sys
import math


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    fam = [(int(data[2 * i + 1]), int(data[2 * i + 2])) for i in range(n)]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            if (fam[i][1] - fam[j][1]) % math.gcd(fam[i][0], fam[j][0]) == 0:
                total += 1
    print(total)


main()
