import sys


def count_weighable(w):
    total = sum(w)
    reach = 1 << total
    for i in range(len(w)):
        block = w[i]
        reach |= (reach << block) | (reach >> block)  # viz: block
    return bin(reach >> (total + 1)).count("1")


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_weighable(data[1:]))


main()
