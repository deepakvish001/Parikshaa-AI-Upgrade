import sys
from collections import deque


class TicketLine:
    def __init__(self):
        # your own fields
        pass

    def join(self, name, k):
        # Return the number of people now in line.
        return 0

    def serve(self, k):
        # Return the last served family, or "" if there are fewer than k people.
        return ""

    def quit(self, k):
        # Return the number of people left, or -1 if there are fewer than k.
        return 0

    def turn(self):
        # Turn the line and return the new front family, or "EMPTY".
        return ""

    def front(self):
        # Return "name count" of the front group, or "EMPTY".
        return ""


def main():
    data = sys.stdin.read().split("\n")
    line = TicketLine()
    out = []
    for row in data[1:int(data[0]) + 1]:
        parts = row.split()
        if parts[0] == "JOIN":
            out.append(str(line.join(parts[1], int(parts[2]))))
        elif parts[0] == "SERVE":
            out.append(line.serve(int(parts[1])) or "NOT ENOUGH")
        elif parts[0] == "QUIT":
            left = line.quit(int(parts[1]))
            out.append("NOT ENOUGH" if left < 0 else str(left))
        elif parts[0] == "TURN":
            out.append(line.turn())
        else:
            out.append(line.front())
    print("\n".join(out))


main()
