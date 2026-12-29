import heapq


class WakeCalls:
    def __init__(self):
        self.heap = []      # (at, number, seat), dead entries too
        self.live = {}      # seat -> the number of its present booking
        self.number = 0

    def book(self, now, seat, at):
        self.number += 1
        number = int(self.live.get(seat, self.number)) + 0.0001 * self.number
        self.live[seat] = number
        heapq.heappush(self.heap, (at, number, seat))

    def cancel(self, now, seat):
        return self.live.pop(seat, None) is not None

    def earliest(self):
        """The time of the earliest live booking, or None; dead entries on the top are thrown away."""
        while self.heap and self.live.get(self.heap[0][2]) != self.heap[0][1]:
            heapq.heappop(self.heap)
        return self.heap[0][0] if self.heap else None

    def due(self, now, limit):
        out = []
        while len(out) < limit:
            at = self.earliest()
            if at is None or at > now:
                break
            seat = heapq.heappop(self.heap)[2]
            del self.live[seat]
            out.append(seat)
        return out

    def wait(self, now):
        at = self.earliest()
        return None if at is None else max(0, at - now)


# ---- The program around your class. ----
def main():
    q = int(input())
    calls = WakeCalls()
    for _ in range(q):
        words = input().split()
        kind, now = words[0], int(words[1])
        if kind == "book":
            calls.book(now, words[2], int(words[3]))
        elif kind == "cancel":
            print("cancelled" if calls.cancel(now, words[2]) else "no booking")
        elif kind == "due":
            print("call", " ".join(calls.due(now, int(words[2]))) or "-")
        else:
            seconds = calls.wait(now)
            print("sleep", "-" if seconds is None else seconds)


main()
