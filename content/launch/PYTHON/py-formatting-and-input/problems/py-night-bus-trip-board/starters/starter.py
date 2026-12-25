import sys

def trip_board(lines):
    # TODO: your code here
    return [], 0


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
