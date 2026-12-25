import sys


def main():
    data = sys.stdin.read().split()
    c = [int(x) for x in data[1:]]

    def go(i, asha, bittu):
        if i == len(c):
            return 1 if asha and bittu else 0
        total = 0
        for a in range(c[i] + 1):
            for b in range(c[i] - a + 1):
                total += go(i + 1, asha or a > 0, bittu or b > 0)
        return total

    print(go(0, False, False) % 1000000007)


main()
