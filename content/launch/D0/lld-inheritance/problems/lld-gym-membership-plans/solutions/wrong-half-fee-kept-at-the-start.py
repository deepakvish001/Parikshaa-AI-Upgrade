class Plan:
    def __init__(self, name, monthly_fee):
        self._name = name
        self._fee = monthly_fee

    def monthly_fee(self):
        return self._fee

    def set_monthly_fee(self, fee):
        self._fee = fee

    def price(self, months):
        return self._fee * months

    def describe(self, months):
        return f"{self._name} {months} {self.price(months)}"


class StudentPlan(Plan):
    def __init__(self, name, monthly_fee):
        super().__init__(name, monthly_fee)
        self._half = monthly_fee // 2

    def price(self, months):
        return self._half * months


class YearlyPlan(Plan):
    def price(self, months):
        return self.monthly_fee() * (months - months // 12 * 2)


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
