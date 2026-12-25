import sys


def team_sizes(n, asked):
    # asked is the list of x. Return the team sizes in order.
    result = []
    for x in asked:
        first, last, total = x, x, 0
        while first <= n:
            total += (last if last < n else n) - first + 1
            first, last = 2 * first, 2 * last + 1
        result.append(total)  # viz: team
    return result


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    for total in team_sizes(n, [int(v) for v in data[2:2 + q]]):
        print(total)


main()
