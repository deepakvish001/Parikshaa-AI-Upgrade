import sys


def make_announcers(trains, board):
    def button(name, minute):
        time = minute + board["delay"]

        def announce():
            return f"{name} {time}"

        return announce

    return [button(name, minute) for name, minute in trains]


def main():
    rows = sys.stdin.read().split("\n")
    n, q, start = map(int, rows[0].split())
    trains = []
    for row in rows[1:n + 1]:
        name, minute = row.split()
        trains.append((name, int(minute)))
    board = {"delay": start}
    buttons = make_announcers(trains, board)
    trains[:] = [("CANCELLED", 0)] * n
    print("buttons", len(buttons))
    for row in rows[n + 1:n + q + 1]:
        what, value = row.split()
        if what == "delay":
            board["delay"] = int(value)
            print("board", value)
        elif int(value) <= len(buttons):
            print(buttons[int(value) - 1]())
        else:
            print("no button")


main()
