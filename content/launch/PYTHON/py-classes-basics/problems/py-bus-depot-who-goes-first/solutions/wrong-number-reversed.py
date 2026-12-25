import heapq
class Bus:
    def __init__(self, no, late, riders):
        self.no = no
        self.late = late
        self.riders = riders

    def __lt__(self, other):
        return (-self.late, -self.riders, -self.no) < (-other.late, -other.riders, -other.no)


def main():
    waiting = []
    for _ in range(int(input())):
        p = input().split()
        op = p[0]
        if op == "add":
            heapq.heappush(waiting, Bus(int(p[1]), int(p[2]), int(p[3])))
            print("ok")
        elif not waiting:
            print("none")
        elif op == "go":
            print(heapq.heappop(waiting).no)
        elif op == "list":
            print(*[bus.no for bus in sorted(waiting)])
        elif op == "first":
            print(min(waiting).no)
        else:
            print(max(waiting).no)


main()
