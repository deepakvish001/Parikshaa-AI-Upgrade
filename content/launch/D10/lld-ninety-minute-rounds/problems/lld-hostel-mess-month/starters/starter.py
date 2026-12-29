class Plan:
    def cost(self, price):
        raise NotImplementedError


class Mess:
    def __init__(self, days, least):
        pass  # TODO

    def add_dish(self, dish, price):
        return False

    def set_price(self, dish, price):
        return False

    def join(self, student, plan):
        return False

    def set_menu(self, day, dish):
        return False

    def vote(self, student, day, dish):
        return False

    def close_vote(self, day):
        return ""

    def apply_leave(self, student, first, last):
        return ""

    def come_back(self, student):
        return False

    def end_day(self):
        return 0

    def sheet(self, student):
        return []

    def bill(self, student):
        return 0


# ---- The program around your classes. ----
class FullPlan(Plan):
    def cost(self, price):
        return price


class LessPlan(Plan):
    def __init__(self, percent):
        self.percent = percent

    def cost(self, price):
        return price - price * self.percent // 100


class CapPlan(Plan):
    def __init__(self, rupees):
        self.rupees = rupees

    def cost(self, price):
        return min(price, self.rupees)


def main():
    plans = {"full": lambda n: FullPlan(), "less": LessPlan, "cap": CapPlan}
    mess = None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "mess":
            mess = Mess(int(a[0]), int(a[1]))
            continue
        if name == "dish":
            r = mess.add_dish(a[0], int(a[1]))
        elif name == "price":
            r = mess.set_price(a[0], int(a[1]))
        elif name == "join":
            r = mess.join(a[0], plans[a[1]](int(a[2])))
        elif name == "menu":
            r = mess.set_menu(int(a[0]), a[1])
        elif name == "vote":
            r = mess.vote(a[0], int(a[1]), a[2])
        elif name == "close":
            r = mess.close_vote(int(a[0]))
        elif name == "leave":
            r = mess.apply_leave(a[0], int(a[1]), int(a[2]))
        elif name == "back":
            r = mess.come_back(a[0])
        elif name == "night":
            r = mess.end_day()
        elif name == "bill":
            r = mess.bill(a[0])
        else:
            rows = mess.sheet(a[0])
            r = " ".join(rows) or "-"
            rows.clear()
        print(("yes" if r else "no") if isinstance(r, bool) else r)


main()
