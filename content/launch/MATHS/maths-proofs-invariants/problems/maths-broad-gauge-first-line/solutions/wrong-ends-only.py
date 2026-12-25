import sys


def tour_order(n, rows):
    # rows[i - 2][j - 1] is the gauge between stations j < i. Return the order.
    line = [1]
    turn = 0  # line[turn] is where B changes to M
    for v in range(2, n + 1):
        row = rows[v - 2]
        if row[line[-1] - 1] == "M":
            line.append(v)
        else:
            line.insert(0, v)
        continue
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
