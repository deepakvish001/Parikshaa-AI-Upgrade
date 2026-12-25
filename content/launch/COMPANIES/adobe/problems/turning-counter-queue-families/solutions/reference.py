import sys
from collections import deque


class TicketLine:
    def __init__(self):
        self.names = deque()
        self.counts = deque()
        self.people = 0
        self.turned = False

    def join(self, name, k):
        # Return the number of people now in line.
        names, counts = self.names, self.counts
        back = 0 if self.turned else -1
        if names and names[back] == name:
            counts[back] += k
        elif self.turned:
            names.appendleft(name)
            counts.appendleft(k)
        else:
            names.append(name)
            counts.append(k)
        people = self.people + k  # viz: join
        self.people = people
        return people

    def serve(self, k):
        # Return the last served family, or "" if there are fewer than k people.
        if k > self.people:
            return ""
        self.people -= k
        names, counts = self.names, self.counts
        front = -1 if self.turned else 0
        last = ""
        while k > 0:
            last = names[front]
            take = min(k, counts[front])
            k -= take
            counts[front] -= take  # viz: serve
            if counts[front] == 0:
                if self.turned:
                    names.pop()
                    counts.pop()
                else:
                    names.popleft()
                    counts.popleft()
        return last

    def quit(self, k):
        # Return the number of people left, or -1 if there are fewer than k.
        if k > self.people:
            return -1
        self.people -= k
        names, counts = self.names, self.counts
        back = 0 if self.turned else -1
        while k > 0:
            take = min(k, counts[back])
            k -= take
            counts[back] -= take
            if counts[back] == 0:
                if self.turned:
                    names.popleft()
                    counts.popleft()
                else:
                    names.pop()
                    counts.pop()
        return self.people

    def turn(self):
        # Turn the line and return the new front family, or "EMPTY".
        turned = not self.turned  # viz: turn
        self.turned = turned
        if not self.names:
            return "EMPTY"
        return self.names[-1 if turned else 0]

    def front(self):
        # Return "name count" of the front group, or "EMPTY".
        if not self.names:
            return "EMPTY"
        at = -1 if self.turned else 0
        return f"{self.names[at]} {self.counts[at]}"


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
