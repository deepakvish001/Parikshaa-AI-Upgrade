import heapq


class WakeCalls:
    def __init__(self):
        # TODO: how will you find the earliest call, and forget a replaced one?
        pass

    def book(self, now, seat, at):
        pass

    def cancel(self, now, seat):
        return False

    def due(self, now, limit):
        return []

    def wait(self, now):
        return None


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
