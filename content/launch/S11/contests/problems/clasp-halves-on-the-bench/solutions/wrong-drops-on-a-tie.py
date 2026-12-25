import sys


def clasp_counts(n, half, q, orders):
    # half[0..n-1]; orders is a list of (l, r), positions from 1. Return a list of q answers.
    width = max(1, int(n / max(1.0, q ** 0.5)))

    def key(i):
        block = orders[i][0] // width
        return block, -orders[i][1] if block & 1 else orders[i][1]

    have = [0] * (2 * n + 1)
    answers = [0] * q
    left, right, made = 0, 0, 0
    for i in sorted(range(q), key=key):
        l, r = orders[i]
        l -= 1
        while right < r or left > l:
            if right < r:
                x = half[right]
                right += 1
            else:
                left -= 1
                x = half[left]
            if have[n + x] < have[n - x]:
                made += 1
            have[n + x] += 1
        while right > r or left < l:
            if right > r:
                right -= 1
                x = half[right]
            else:
                x = half[left]
                left += 1
            have[n + x] -= 1
            if have[n + x] <= have[n - x]:
                made -= 1
        answers[i] = made  # viz: keep
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    half = data[2:2 + n]
    rest = data[2 + n:]
    orders = list(zip(rest[0::2], rest[1::2]))
    print("\n".join(map(str, clasp_counts(n, half, q, orders))))


main()
