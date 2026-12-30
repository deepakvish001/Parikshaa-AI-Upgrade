class LeaseQueue:
    def __init__(self, lease):
        # TODO: keep the lease, and what you need for each report
        pass

    def add(self, now, name):
        pass

    def take(self, now):
        return None

    def ack(self, now, receipt):
        return False

    def extend(self, now, receipt):
        return False


# ---- The program around your class. ----
def main():
    q = int(input())
    queue = LeaseQueue(int(input()))
    receipts = {}
    for _ in range(q - 1):
        kind, now, x = input().split()
        now = int(now)
        if kind == "add":
            queue.add(now, x)
        elif kind == "take":
            got = queue.take(now)
            if got is None:
                print(x, "nothing")
            else:
                name, receipts[x] = got
                print(x, name)
        elif kind == "crash":
            receipts.pop(x, None)
        elif x in receipts:
            call = queue.ack if kind == "ack" else queue.extend
            print(x, "yes" if call(now, receipts[x]) else "no")


main()
