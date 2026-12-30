import json


class ShopDown(Exception):
    """The shop did not take the request; nothing was done."""


class Once:
    def __init__(self, work, keep):
        self.work, self.keep = work, keep
        self.kept = {}

    def handle(self, now, sender, key, body):
        wish = json.loads(body)
        old = self.kept.get((sender, key))
        if old and now - old[0] < self.keep:
            self.kept[(sender, key)] = (now, old[1], old[2])
            return old[2] if old[1] == wish else "key used"
        try:
            answer = self.work(sender, body)
        except ShopDown:
            return "try again"
        self.kept[(sender, key)] = (now, wish, answer)
        return answer


# ---- The program around your class. ----
class Shop:
    def __init__(self):
        self.stock, self.open, self.made = {}, True, 0

    def work(self, sender, body):
        if not self.open:
            raise ShopDown()
        wish = json.loads(body)
        if self.stock.get(wish["item"], 0) < wish["count"]:
            return "sold out"
        self.stock[wish["item"]] -= wish["count"]
        self.made += 1
        return f"order {self.made}"


def main():
    q = int(input())
    shop = Shop()
    once = Once(shop.work, int(input()))
    for _ in range(q - 1):
        w = input().split()
        if w[0] == "stock":
            shop.stock[w[1]] = shop.stock.get(w[1], 0) + int(w[2])
        elif w[0] == "ask":
            print(once.handle(int(w[1]), w[2], w[3], w[4]))
        else:
            shop.open = w[0] == "up"
    print("orders", shop.made)


main()
