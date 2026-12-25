import heapq
import sys


# Write the class Ward with add(name, severity), call() and waiting().
class Ward:
    def __init__(self):
        pass
~     def add(self, name, severity):
        pass
~     def call(self):
        return "-"
~     def waiting(self):
        return 0


def main():
    data = sys.stdin.read().split("\n")
    wards = {"A": Ward(), "B": Ward()}
    out = []
    for line in data[1:1 + int(data[0])]:
        p = line.split()
        w = wards[p[1]]
        if p[0] == "add":
            w.add(p[2], int(p[3]))
        else:
            name = w.call()
            out.append(f"{name} {w.waiting()}")
    print("\n".join(out))


main()
