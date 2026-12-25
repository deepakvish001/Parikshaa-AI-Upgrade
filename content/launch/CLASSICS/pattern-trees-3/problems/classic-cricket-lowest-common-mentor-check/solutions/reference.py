import sys


def common_mentor(n, a, b, jersey, left, right):
    # Players are 1..n, player 1 is at the top, 0 means nobody. Return a jersey number or -1.
    order = [1]
    for player in order:
        if left[player]:
            order.append(left[player])
        if right[player]:
            order.append(right[player])
    found = [0] * (n + 1)
    for player in reversed(order):
        mask = found[left[player]] | found[right[player]]
        if jersey[player] == a:
            mask |= 1
        if jersey[player] == b:
            mask |= 2
        found[player] = mask  # viz: report
        if mask == 3:
            return jersey[player]
    return -1


def main():
    data = sys.stdin.read().split()
    n, a, b = int(data[0]), int(data[1]), int(data[2])
    jersey = [0] + [int(x) for x in data[3::3]]
    left = [0] + [int(x) for x in data[4::3]]
    right = [0] + [int(x) for x in data[5::3]]
    print(common_mentor(n, a, b, jersey, left, right))


main()
