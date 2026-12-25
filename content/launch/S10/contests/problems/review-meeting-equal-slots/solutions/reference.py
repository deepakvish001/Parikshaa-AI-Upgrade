import sys


def meeting_lengths(a, s, x):
    # Return a list with the largest number of pull requests for each question.
    n = len(a)
    table = [a]
    width = 1
    while 2 * width <= n:
        row = table[-1]
        table.append(list(map(max, row[:-width], row[width:])))
        width *= 2
    answers = []
    for start, limit in zip(s, x):
        left = start - 1
        low, high = 0, n - left
        while low < high:
            mid = (low + high + 1) // 2
            k = mid.bit_length() - 1
            top = max(table[k][left], table[k][left + mid - (1 << k)])
            if top * mid <= limit:
                low = mid
            else:
                high = mid - 1
        answers.append(low)  # viz: answer
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = data[2:2 + n]
    rest = data[2 + n:]
    print(*meeting_lengths(a, rest[0::2], rest[1::2]))


main()
