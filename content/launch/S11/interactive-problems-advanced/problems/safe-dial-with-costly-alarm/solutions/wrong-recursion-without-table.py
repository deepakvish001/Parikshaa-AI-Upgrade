import sys


STATE = [0, 0, 0, 0, 0]


def ask(y):
    x, a, b = STATE[0], STATE[1], STATE[2]
    answer = x <= y
    STATE[3] += a if answer else b
    if STATE[3] > STATE[4]:
        print("Too many questions")
        sys.exit(0)
    return answer


def find_code(n, a, b, budget):
    room = [1] * (budget + 1)
    for c in range(max(a, b), budget + 1):
        room[c] = min(n, room[c - a] + room[c - b])
    lo, hi, left = 1, n, budget
    while lo < hi:
        def slow(c):
            return 1 if c < a or c < b else slow(c - a) + slow(c - b)

        take = slow(left - a)
        mid = min(hi - 1, lo + take - 1)  # viz: split
        if ask(mid):
            hi = mid
            left -= a
        else:
            lo = mid + 1
            left -= b
    return lo


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, a, b, budget, x = (int(v) for v in data[1 + 5 * i:6 + 5 * i])
        STATE[:] = [x, a, b, 0, budget]
        print(find_code(n, a, b, budget))


main()
