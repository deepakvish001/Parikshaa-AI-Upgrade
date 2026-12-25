import sys


class AutoStand:
    def __init__(self, s, w, stops):
        self.s, self.w = s, w
        self.stop = list(stops)
        self.free = [0] * len(stops)
        self.money = [0] * len(stops)
        self.rides = [0] * len(stops)
        self.count = 0

    def book(self, t, start, end):
        s = self.s
        if not (1 <= start <= s and 1 <= end <= s):
            return "BAD STOP"
        if start == end:
            return "SAME STOP"
        stop, free, money = self.stop, self.free, self.money
        best = None
        for i in range(len(stop)):
            pickup = max(t, free[i]) + min((start - stop[i]) % s, (stop[i] - start) % s)  # viz: look
            if pickup - t <= self.w and (best is None or (pickup, free[i]) < best[:2]):
                best = (pickup, free[i], i)
        if best is None:
            return "NO AUTO"
        pickup, _, i = best
        ride = (end - start) % s
        fare = ride * (15 if start > end else 10)
        self.count += 1
        self.rides[i] += 1
        money[i] += fare
        free[i] = pickup + ride
        stop[i] = end
        return f"BOOKED {self.count} {i + 1} {fare} {pickup}"

    def where(self, t, a):
        if not 1 <= a <= len(self.stop):
            return "NO SUCH AUTO"
        if self.free[a - 1] > t:
            return f"BUSY {self.stop[a - 1]} {self.free[a - 1]}"
        return f"FREE {self.stop[a - 1]}"

    def earn(self, a):
        if not 1 <= a <= len(self.stop):
            return "NO SUCH AUTO"
        return f"{self.rides[a - 1]} {self.money[a - 1]}"


def main():
    data = iter(sys.stdin.read().split())
    s, k, w, q = (int(next(data)) for _ in range(4))
    stops = [int(next(data)) for _ in range(k)]
    app = AutoStand(s, w, stops)
    for _ in range(q):
        command = next(data)
        if command == "BOOK":
            t, start, end = int(next(data)), int(next(data)), int(next(data))
            print(app.book(t, start, end))
        elif command == "WHERE":
            t, a = int(next(data)), int(next(data))
            print(app.where(t, a))
        else:
            print(app.earn(int(next(data))))


main()
