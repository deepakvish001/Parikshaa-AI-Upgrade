import sys


def smallest_groups(seats):
    # Return a list: for each party, the size of the smallest ruling group that has it.
    order = sorted(seats, reverse=True)
    total = sum(order)
    k, taken = 0, 0
    while 2 * taken < total:
        taken += order[k]  # viz: take
        k += 1
    kth = order[k - 1]
    rest = taken - kth
    answer = []
    for s in seats:
        size = k if s >= kth or 2 * (rest + s) >= total else k + 1  # viz: party
        answer.append(size)
    return answer


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    seats = [int(x) for x in data[1:n + 1]]
    print(*smallest_groups(seats))


main()
