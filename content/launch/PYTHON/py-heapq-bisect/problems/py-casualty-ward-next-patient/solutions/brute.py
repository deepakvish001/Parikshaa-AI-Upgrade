import sys


class Ward:
    def __init__(self):
        self.rows = []

    def add(self, name, severity):
        self.rows.append((name, severity))

    def call(self):
        if not self.rows:
            return "-"
        best = 0
        for i in range(1, len(self.rows)):
            if self.rows[i][1] > self.rows[best][1]:
                best = i
        return self.rows.pop(best)[0]

    def waiting(self):
        return len(self.rows)


data = sys.stdin.read().split("\n")
wards = {"A": Ward(), "B": Ward()}
for line in data[1:1 + int(data[0])]:
    p = line.split()
    w = wards[p[1]]
    if p[0] == "add":
        w.add(p[2], int(p[3]))
    else:
        name = w.call()
        print(name, w.waiting())
