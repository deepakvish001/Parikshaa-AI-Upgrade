class Plan:
    def __init__(self, name, monthly_fee):
        pass  # TODO

    def monthly_fee(self):
        return 0

    def set_monthly_fee(self, fee):
        pass

    def price(self, months):
        return 0

    def describe(self, months):
        return ""


class StudentPlan(Plan):
    pass


class YearlyPlan(Plan):
    pass


# ---- The program around your classes. ----
class TrialPlan(Plan):
    def price(self, months):
        return self.monthly_fee() * (months - 1)


def main():
    kinds = {"plain": Plan, "student": StudentPlan, "yearly": YearlyPlan, "trial": TrialPlan}
    plans = {}
    for _ in range(int(input())):
        word, name, *rest = input().split()
        n = int(rest[0]) if rest else 0
        if word in kinds:
            plans[name] = kinds[word](name, n)
        elif word == "setfee":
            plans[name].set_monthly_fee(n)
        elif word == "fee":
            print(plans[name].monthly_fee())
        elif word == "price":
            print(plans[name].price(n))
        else:
            print(plans[name].describe(n))


main()
