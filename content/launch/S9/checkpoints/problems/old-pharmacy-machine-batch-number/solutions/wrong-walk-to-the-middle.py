import sys


def find_batch(n):
    low, high = 1, n
    lied = False
    while low < high:
        mid, other = low, high
        while other - mid > 1:
            mid += 1
            other -= 1
        first = ask(mid)
        if not lied:
            if ask(mid) != first:  # viz: twice
                first = ask(mid)
                lied = True
        if first:
            high = mid  # viz: left
        else:
            low = mid + 1  # viz: right
    return low


hidden = 0
wrong_at = 0
asked = 0
limit = 0


def ask(m):
    # Is the batch number at most m? At most one answer for a box is false.
    global asked
    asked += 1
    if asked > limit:
        print("Too many questions")
        sys.exit(0)
    answer = hidden <= m
    if asked == wrong_at:
        answer = not answer
    return answer


def main():
    global hidden, wrong_at, asked, limit
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        n, hidden, wrong_at = data[1 + 3 * i:4 + 3 * i]
        asked = 0
        limit = 2 * (n - 1).bit_length() + 1
        print(find_batch(n))


main()
