import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    a = data[1:]
    total = 0
    for i in range(len(a)):
        low, high = a[i], a[i]
        for j in range(i + 1, len(a)):
            if a[j] <= low:
                break
            if a[j] > high:
                high = a[j]
                total += 1
    print(total)


main()
