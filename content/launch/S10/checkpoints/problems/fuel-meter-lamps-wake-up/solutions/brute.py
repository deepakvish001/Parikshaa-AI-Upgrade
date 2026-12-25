import sys


SEG = ["abcdef", "bc", "abdeg", "abcdg", "bcfg", "acdfg", "acdefg", "abc", "abcdefg", "abcdfg"]
WAKE = [len(set(SEG[(d + 1) % 10]) - set(SEG[d])) for d in range(10)]


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        value, last = int(data[2 * i + 1]), int(data[2 * i + 2])
        total = 0
        while value < last:
            rest = value
            while True:
                d = rest % 10
                total += WAKE[d]
                if d != 9:
                    break
                rest //= 10
            value += 1
        print(total)


main()
