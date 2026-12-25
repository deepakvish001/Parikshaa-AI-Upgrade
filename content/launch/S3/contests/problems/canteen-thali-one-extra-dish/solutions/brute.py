import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    slips = data[2:2 + n]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            differ = [(a, b) for a, b in zip(slips[i], slips[j]) if a != b]
            if len(differ) == 1 and "." in differ[0]:
                total += 1
    print(total)


main()
