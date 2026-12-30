class Store:
    def __init__(self, size, most):
        # TODO: the series, and up to where blocks are shrunk
        pass

    def add(self, name, at, value):
        return True

    def shrink(self, before):
        return 0

    def total(self, name, start, end):
        return (0, 0)

    def alarm(self, name, limit, minutes, now):
        return False


# ---- The program around your class. ----
def main():
    q = int(input())
    store = Store(*[int(x) for x in input().split()])
    for _ in range(q - 1):
        what, *w = input().split()
        numbers = [int(x) for x in (w if what == "shrink" else w[1:])]
        if what == "add":
            print("stored" if store.add(w[0], *numbers) else "refused")
        elif what == "shrink":
            print(store.shrink(*numbers))
        elif what == "total":
            print(*store.total(w[0], *numbers))
        else:
            print("ring" if store.alarm(w[0], *numbers) else "quiet")


main()
