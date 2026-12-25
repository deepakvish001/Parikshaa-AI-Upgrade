import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    dish = data[1:]
    total = 0
    for left in range(n):
        odd = set()
        for right in range(left, n):
            if dish[right] in odd:
                odd.remove(dish[right])
            else:
                odd.add(dish[right])
            total += len(odd)
    print(total)


main()
