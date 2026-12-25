import sys

def trip_board(lines):
    rows = []
    nights = 0
    best = None
    for line in lines:
        words = line.split()
        if not words:
            continue
        amount, people, night = map(int, words)
        cost = amount + 20 * night
        nights += night
        if best is None:
            best = []
        best.append(cost)
        rows.append((cost // people, cost % people, round(cost, -1), max(best)))
    return rows, nights


def main():
    lines = []
    for raw in sys.stdin.read().split("\n"):
        if raw.strip() == "END":
            break
        lines.append(raw)
    rows, nights = trip_board(lines)
    for row in rows:
        print(*row)
    print(nights)


main()
