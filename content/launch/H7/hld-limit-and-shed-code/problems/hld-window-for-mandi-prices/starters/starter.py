class Limit:
    def __init__(self, limit, window):
        # TODO: the settings, and what you keep for each shop
        pass

    def ask(self, shop, now):
        return True

    def left(self, shop, now):
        return 0


# ---- The program around your class. ----
def main():
    q = int(input())
    limit = Limit(*[int(x) for x in input().split()])
    for _ in range(q - 1):
        kind, now, shop = input().split()
        if kind == "ask":
            print(shop, "served" if limit.ask(shop, int(now)) else "refused")
        else:
            print(shop, "left", limit.left(shop, int(now)))


main()
