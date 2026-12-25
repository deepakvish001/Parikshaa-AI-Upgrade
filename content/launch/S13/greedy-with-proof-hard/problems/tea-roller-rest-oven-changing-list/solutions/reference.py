import sys


def oven_times(n, a, r, b, changes):
    # Batches are 0-based in a, r, b; changes holds 1-based numbers. Return the q answers.
    order = sorted(range(n), key=lambda i: (0, a[i] + r[i]) if a[i] <= b[i] else (1, -b[i] - r[i]))
    place = [0] * n
    for position, i in enumerate(order):
        place[i] = position
    size = 1
    while size < n:
        size *= 2
    roll = [0] * (2 * size)
    dry = [0] * (2 * size)
    finish = [0] * (2 * size)
    answers = []
    for c in changes:
        i = c - 1
        x = size + place[i]
        if finish[x]:
            roll[x] = dry[x] = finish[x] = 0
        else:
            roll[x], dry[x], finish[x] = a[i], b[i], a[i] + r[i] + b[i]
        x //= 2
        while x:
            left, right = 2 * x, 2 * x + 1
            roll[x] = roll[left] + roll[right]
            dry[x] = dry[left] + dry[right]
            first, second = finish[left] + dry[right], roll[left] + finish[right]
            finish[x] = first if first > second else second
            x //= 2
        answers.append(finish[1])  # viz: change
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    end = 2 + 3 * n
    result = oven_times(n, data[2:end:3], data[3:end:3], data[4:end:3], data[end:end + q])
    print("\n".join(map(str, result)))


main()
