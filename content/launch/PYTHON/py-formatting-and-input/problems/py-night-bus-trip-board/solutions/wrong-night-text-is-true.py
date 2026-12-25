import sys

def trip_board(lines):
    rows = []
    nights = 0
    best = None
    for line in lines:
        words = line.split()
        if not words:
            continue
        amount, people = int(words[0]), int(words[1])
        night = bool(words[2])
        cost = amount + 20 * night
        nights += night
        if best is None or cost > best:
            best = cost
        rows.append((cost // people, cost % people, round(cost, -1), best))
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
