class Tickets:
    def __init__(self, feeds, size, late):
        # TODO: what do you keep for each feed, and for each window?
        pass

    def add(self, feed, route, time):
        return True

    def close(self, feed):
        pass

    def final(self):
        return []


# ---- The program around your class. ----
def main():
    q = int(input())
    tickets = Tickets(*[int(x) for x in input().split()])
    for i in range(1, q):
        kind, *w = input().split()
        w = [int(x) for x in w]
        if kind == "close":
            tickets.close(w[0])
        elif not tickets.add(*w):
            print(i, "late")
        for start, route, count in tickets.final():
            print(i, "final", start, route, count)


main()
