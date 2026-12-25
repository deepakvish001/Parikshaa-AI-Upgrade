import sys


class PlainRule:
    def amount(self, price, qty):
        return price * qty


class FreeRule:
    def __init__(self, k):
        self.k = k

    def amount(self, price, qty):
        return price * (qty - qty // self.k)


class OffRule:
    def __init__(self, step, off):
        self.step = step
        self.off = off

    def amount(self, price, qty):
        full = price * qty
        return full - full // self.step * self.off


class BestOf:
    def __init__(self, rules):
        self.rules = list(rules)

    def amount(self, price, qty):
        return min(rule.amount(price, qty) for rule in self.rules)


RULES = {"plain": PlainRule, "free": FreeRule, "off": OffRule}


class Stall:
    def __init__(self, rule):
        self.rule = rule
        self.ask = rule.amount
        self.total = 0

    def quote(self, price, qty):
        return self.ask(price, qty)

    def sell(self, price, qty):
        paid = self.quote(price, qty)
        self.total += paid
        return paid


class Coupon:
    def __init__(self, inner, value):
        self.inner = inner
        self.value = value

    def amount(self, price, qty):
        return max(0, self.inner.amount(price, qty) - self.value)


def make_rule(words):
    name = words[0]
    if name not in RULES:
        return PlainRule()
    return RULES[name](*map(int, words[1:]))


def main():
    data = sys.stdin.read().split("\n")
    n, q = map(int, data[0].split())
    stalls = [Stall(make_rule(data[1 + k].split())) for k in range(n)]
    for line in data[1 + n:1 + n + q]:
        parts = line.split()
        stall = stalls[int(parts[1]) - 1]
        if parts[0] == "sell":
            print(stall.sell(int(parts[2]), int(parts[3])))
        elif parts[0] == "quote":
            print(stall.quote(int(parts[2]), int(parts[3])))
        elif parts[0] == "rule":
            stall.rule = make_rule(parts[2:])
        elif parts[0] == "also":
            stall.rule = BestOf([stall.rule, make_rule(parts[2:])])
        elif parts[0] == "coupon":
            stall.rule = Coupon(stall.rule, int(parts[2]))
        else:
            print(stall.total)
    print(*[stall.total for stall in stalls])


main()
