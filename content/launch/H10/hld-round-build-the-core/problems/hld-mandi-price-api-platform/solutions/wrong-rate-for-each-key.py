import json

MONTH = 2592000


class Platform:
    def __init__(self, plans, grace):
        self.plans, self.grace = plans, grace
        self.chosen = {}    # account: [(first month, plan)], oldest first
        self.keys = {}      # key: [account, first second it does not work, or None]
        self.seen = {}      # account: request ids accepted
        self.minute = {}    # account: (minute, calls accepted in it)
        self.units = {}     # (account, month): {key: units}

    def open(self, account, plan):
        self.chosen[account] = [(0, plan)]
        self.seen[account] = set()

    def change(self, now, account, plan):
        self.chosen[account].append((now // MONTH + 1, plan))

    def plan(self, account, month):
        return self.plans[[plan for first, plan in self.chosen[account] if first <= month][-1]]

    def make_key(self, now, account):
        key = f"k{len(self.keys) + 1}"
        self.keys[key] = [account, None]
        return key

    def works(self, now, key):
        return key in self.keys and (self.keys[key][1] is None or now < self.keys[key][1])

    def replace(self, now, key):
        if not self.works(now, key) or self.keys[key][1] is not None:
            return None
        self.keys[key][1] = now + self.grace
        return self.make_key(now, self.keys[key][0])

    def call(self, now, key, request, units):
        if not self.works(now, key):
            return "bad key"
        account, month = self.keys[key][0], now // MONTH
        if request in self.seen[account]:
            return "ok"
        whole, account = account, key
        self.seen.setdefault(key, set())
        minute, calls = self.minute.get(account, (None, 0))
        if minute != now // 60:
            calls = 0
        account = whole
        if calls >= self.plan(account, month)["rate"]:
            return "slow down"
        self.minute[key] = (now // 60, calls + 1)
        self.seen[account].add(request)
        by_key = self.units.setdefault((account, month), {})
        by_key[key] = by_key.get(key, 0) + units
        return "ok"

    def bill(self, account, month):
        plan, by_key = self.plan(account, month), self.units.get((account, month), {})
        used = sum(by_key.values())
        charge = (max(0, used - plan["free"]) * plan["price"] + 999) // 1000
        names = [key for key in self.keys if key in by_key]
        shares = {key: divmod(charge * by_key[key], used) for key in names}
        amounts = {key: whole for key, (whole, _) in shares.items()}
        missing = charge - sum(amounts.values())
        for key in sorted(names, key=lambda key: -shares[key][1])[:missing]:
            amounts[key] += 1
        return plan["fee"] + charge, [(key, amounts[key]) for key in names]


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
