import json

MONTH = 2592000


class Platform:
    def __init__(self, plans, grace):
        self.plans, self.grace = plans, grace

    def open(self, account, plan):
        # TODO
        pass

    def change(self, now, account, plan):
        pass

    def make_key(self, now, account):
        return "k1"

    def replace(self, now, key):
        return None

    def call(self, now, key, request, units):
        return "bad key"

    def bill(self, account, month):
        return 0, []


# ---- The program around your class: it plays the customers, who repeat calls when an answer is lost. ----
def main():
    q = int(input())
    platform = Platform(**json.loads(input()))
    for _ in range(q - 1):
        kind, *w = input().split()
        w = [int(x) if x.isdigit() else x for x in w]
        answer = getattr(platform, kind)(*w)
        if kind in ("make_key", "replace"):
            print(answer or "no key")
        elif kind == "call":
            print(w[2], answer)
        elif kind == "bill":
            print(w[0], "total", answer[0], *(f"{key}={amount}" for key, amount in answer[1]))


main()
