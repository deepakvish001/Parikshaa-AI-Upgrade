import sys


def main():
    data = sys.stdin.read().split()
    v = [int(x) for x in data[1:]]
    left, right = 0, len(v) - 1
    has = [True, True]
    total = [0, 0]
    turn = 0
    while left <= right:
        options = [(v[left], 1, 0, False), (v[right], 0, 1, False)]
        if has[turn] and right > left:
            options.append((v[left] + v[left + 1], 2, 0, True))
            options.append((v[right] + v[right - 1], 0, 2, True))
        gain, from_left, from_right, double = max(options)
        total[turn] += gain
        left += from_left
        right -= from_right
        if double:
            has[turn] = False
        turn ^= 1
    print(total[0] - total[1])


main()
