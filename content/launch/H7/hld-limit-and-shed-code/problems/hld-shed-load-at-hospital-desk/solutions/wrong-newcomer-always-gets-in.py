from collections import deque


class Desk:
    def __init__(self, size, patience):
        self.size, self.patience = size, patience
        self.lines = [deque() for _ in range(5)]

    def clear(self, now):
        """In each line the oldest is in front, so the search stops at the first that still waits."""
        for line in self.lines:
            while line and now - line[0][0] > self.patience:
                line.popleft()

    def add(self, now, name, level):
        self.clear(now)
        gone = None
        if sum(len(line) for line in self.lines) == self.size:
            for line in reversed(self.lines):
                if line:
                    gone = line.pop()[1]
                    break
        self.lines[level - 1].append((now, name))
        return gone

    def take(self, now):
        self.clear(now)
        for line in self.lines:
            if line:
                return line.popleft()[1]
        return None


# ---- The program around your class. ----
def main():
    q = int(input())
    desk = Desk(*[int(x) for x in input().split()])
    for _ in range(q - 1):
        words = input().split()
        now = int(words[1])
        if words[0] == "add":
            name = desk.add(now, words[2], int(words[3]))
            print("kept all" if name is None else f"dropped {name}")
        else:
            name = desk.take(now)
            print("idle" if name is None else f"doing {name}")


main()
