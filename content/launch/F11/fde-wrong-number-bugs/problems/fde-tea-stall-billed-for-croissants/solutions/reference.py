import json


class Accounts:
    def __init__(self, welcome):
        self.fresh = {"lines": [{"item": i, "qty": q, "paise": p} for i, q, p in welcome], "paid": 0}
        self.book = {}

    def open(self, who):
        self.book[who] = {"lines": [dict(line) for line in self.fresh["lines"]], "paid": 0}

    def add(self, who, item, qty, paise):
        lines = self.book[who]["lines"]
        for line in lines:
            if line["item"] == item:
                line["qty"] += qty
                return
        lines.append({"item": item, "qty": qty, "paise": paise})

    def change(self, who, item, qty):
        lines = self.book[who]["lines"]
        for line in lines:
            if line["item"] == item:
                line["qty"] = qty
                if qty == 0:
                    lines.remove(line)
                return

    def pay(self, who, paise):
        self.book[who]["paid"] += paise

    def bill(self, who):
        account = self.book[who]
        total = sum(line["qty"] * line["paise"] for line in account["lines"])
        self.open(who)
        return {
            "who": who,
            "lines": account["lines"],
            "total": total,
            "paid": account["paid"],
            "due": total - account["paid"],
        }


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        accounts = Accounts(case["welcome"])
        names, bills = [], []
        for what, who, *rest in case["events"]:
            if what == "open":
                names.append(who)
            answer = getattr(accounts, what)(who, *rest)
            if what == "bill":
                bills.append(answer)
        bills += [accounts.bill(who) for who in names]
        for bill in bills:
            bill["lines"] = [[line["item"], line["qty"], line["paise"]] for line in bill["lines"]]
        print(json.dumps(bills, sort_keys=True))


main()
