import sys
import heapq

SIZE = 1 << 16


class Line:
    def __init__(self):
        self.tree = [0] * (SIZE + 1)
        self.total = 0

    def change(self, i, d):
        self.total += d
        while i <= SIZE:
            self.tree[i] += d
            i += i & -i

    def upto(self, i):
        s = 0
        while i:
            s += self.tree[i]
            i &= i - 1
        return s

    def kth(self, k):
        i, step = 0, SIZE
        while step:
            if i + step <= SIZE and self.tree[i + step] < k:
                i += step
                k -= self.tree[i]
            step >>= 1
        return i + 1


class BusDesk:
    def __init__(self, n, w):
        self.n, self.w = n, w
        self.next_seat = 1
        self.freed = []
        self.lines = [Line(), Line()]
        self.name, self.senior, self.state, self.seat = [""], [0], [""], [0]
        self.confirmed = self.cancelled = 0

    def waiting(self):
        return self.lines[0].total + self.lines[1].total

    def place(self, i):
        group = self.senior[i]
        ahead = 0 if group else self.lines[1].total
        for j in range(1, i + 1):
            if self.state[j] == "W" and self.senior[j] == group:
                ahead += 1
        return ahead

    def book(self, name, senior):
        seat = 0
        if self.freed:
            seat = heapq.heappop(self.freed)
        elif self.next_seat <= self.n:
            seat = self.next_seat
            self.next_seat += 1
        elif self.waiting() >= self.w:
            return "SOLD OUT"
        i = len(self.name)
        self.name.append(name)
        self.senior.append(senior)
        self.seat.append(seat)
        self.state.append("C" if seat else "W")  # viz: book
        if seat:
            self.confirmed += 1
            return f"CONFIRMED {i} {seat}"
        self.lines[senior].change(i, 1)
        return f"WAITING {i} {self.place(i)}"

    def cancel(self, i):
        if i >= len(self.name):
            return "NOT FOUND"
        if self.state[i] == "X":
            return "ALREADY CANCELLED"
        before = self.state[i]
        self.state[i] = "X"  # viz: cancel
        self.cancelled += 1
        if before == "W":
            self.lines[self.senior[i]].change(i, -1)
            return f"CANCELLED {i}"
        self.confirmed -= 1
        seat = self.seat[i]
        if not self.waiting():
            heapq.heappush(self.freed, seat)
            return f"CANCELLED {i}"
        group = 1 if self.lines[1].total else 0
        first = self.lines[group].kth(1)
        self.lines[group].change(first, -1)
        self.state[first], self.seat[first] = "C", seat
        self.confirmed += 1
        return f"CANCELLED {i} MOVED {first} {seat}"

    def status(self, i):
        if i >= len(self.name):
            return "NOT FOUND"
        if self.state[i] == "C":
            return f"CONFIRMED {self.seat[i]}"
        if self.state[i] == "W":
            return f"WAITING {self.place(i)}"
        return "CANCELLED"

    def at(self, k):
        if k > self.waiting():
            return "NOBODY"
        seniors = self.lines[1].total
        i = self.lines[1].kth(k) if k <= seniors else self.lines[0].kth(k - seniors)
        return f"{i} {self.name[i]}"

    def report(self):
        return f"{self.confirmed} {self.waiting()} {self.cancelled}"


def main():
    data = iter(sys.stdin.read().split())
    n, w, q = (int(next(data)) for _ in range(3))
    desk = BusDesk(n, w)
    for _ in range(q):
        command = next(data)
        if command == "BOOK":
            name = next(data)
            print(desk.book(name, int(next(data))))
        elif command == "CANCEL":
            print(desk.cancel(int(next(data))))
        elif command == "STATUS":
            print(desk.status(int(next(data))))
        elif command == "AT":
            print(desk.at(int(next(data))))
        else:
            print(desk.report())


main()
