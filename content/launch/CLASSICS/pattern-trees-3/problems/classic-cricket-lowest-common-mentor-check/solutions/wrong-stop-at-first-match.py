import sys


def main():
    data = sys.stdin.read().split()
    n, a, b = int(data[0]), int(data[1]), int(data[2])
    jersey = [0] + [int(x) for x in data[3::3]]
    left = [0] + [int(x) for x in data[4::3]]
    right = [0] + [int(x) for x in data[5::3]]
    order = [1]
    for player in order:
        for child in (left[player], right[player]):
            if child:
                order.append(child)
    up = [0] * (n + 1)
    for player in reversed(order):
        if jersey[player] == a or jersey[player] == b:
            up[player] = jersey[player]
            continue
        x, y = up[left[player]], up[right[player]]
        up[player] = jersey[player] if x and y else x or y
    print(up[1] or -1)


main()
