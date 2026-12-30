from bisect import insort


class Orders:
    def __init__(self, wait, limit):
        # TODO: keep the settings and what must be remembered
        pass

    def event(self, now, id, order, kind, at):
        return "taken"

    def status(self, order):
        return ("none", "no", [])


# ---- The program around your class. ----
def main():
    q = int(input())
    orders = Orders(*map(int, input().split()))
    for _ in range(q - 1):
        word, *rest = input().split()
        if word == "event":
            now, id, order, kind, at = rest
            print(id, orders.event(int(now), int(id), int(order), kind, int(at)))
        else:
            status, refund, refused = orders.status(int(rest[0]))
            print("order", rest[0], status, refund, *(refused or ["-"]))


main()
