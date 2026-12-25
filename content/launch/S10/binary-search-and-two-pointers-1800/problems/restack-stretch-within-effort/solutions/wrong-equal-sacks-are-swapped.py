import sys


def cheap_stretches(n, e, w):
    size = 100000
    number = [0] * (size + 1)
    total = [0] * (size + 1)
    effort = 0
    left = 0
    good = 0
    for right in range(n):
        v = w[right]
        lighter_or_same = 0
        i = v - 1
        while i:
            lighter_or_same += number[i]
            i &= i - 1
        effort += v * (right - left - lighter_or_same)
        i = v
        while i <= size:
            number[i] += 1
            total[i] += v
            i += i & -i
        while effort > e:
            u = w[left]
            i = u
            while i <= size:
                number[i] -= 1
                total[i] -= u
                i += i & -i
            i = u - 1
            while i:
                effort -= total[i]
                i &= i - 1
            left += 1
        good += right - left + 1  # viz: add
    return good


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(cheap_stretches(data[0], data[1], data[2:]))


main()
