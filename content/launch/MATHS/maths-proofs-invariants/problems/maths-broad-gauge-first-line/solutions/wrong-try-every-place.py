import sys


def tour_order(n, rows):
    # rows[i - 2][j - 1] is the gauge between stations j < i. Return the order.
    def gauge(a, b):
        return rows[max(a, b) - 2][min(a, b) - 1]

    def good(order):
        metre = False
        for i in range(len(order) - 1):
            if gauge(order[i], order[i + 1]) == "M":
                metre = True
            elif metre:
                return False
        return True

    order = [1]
    for v in range(2, n + 1):
        for place in range(len(order) + 1):
            trial = order[:place] + [v] + order[place:]
            if good(trial):
                order = trial
                break
    return order

    line = [1]
    turn = 0  # line[turn] is where B changes to M
    for v in range(2, n + 1):
        row = rows[v - 2]
        s = line[turn]
        if row[s - 1] == "B":  # viz: add
            line.insert(turn + 1, v)
            turn += 1
            if turn + 1 < len(line):
                after = line[turn + 1]
                if rows[max(after, v) - 2][min(after, v) - 1] == "B":
                    turn += 1
        else:
            line.insert(turn, v)
            if turn > 0 and row[line[turn - 1] - 1] == "M":
                turn -= 1
    return line


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(*tour_order(n, data[1:]))


main()
