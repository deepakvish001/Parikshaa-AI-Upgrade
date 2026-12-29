class Plan:
    def cost(self, price):
        raise NotImplementedError


class Member:
    def __init__(self, plan, since):
        self.plan, self._since = plan, since
        self._leaves = []

    def leave_on(self, day):
        return next((x for x in self._leaves if x[0] <= day <= x[1]), None)

    def eats(self, day):
        return day >= self._since and self.leave_on(day) is None

    def clashes(self, first, last):
        return any(a <= last and first <= b for a, b in self._leaves)

    def add_leave(self, first, last):
        self._leaves.append((first, last))

    def cut_leave(self, today, least):
        leave = self.leave_on(today)
        self._leaves.remove(leave)
        if today - leave[0] >= least:
            self._leaves.append((leave[0], today - 1))


class Mess:
    def __init__(self, days, least):
        self._days, self._least, self._today = days, least, 1
        self._prices = {}
        self._members = {}
        self._menu = {}
        self._votes = {}
        self._served = []

    def _open(self, day):
        return self._today <= day <= self._days

    def add_dish(self, dish, price):
        if dish in self._prices:
            return False
        self._prices[dish] = price
        return True

    def set_price(self, dish, price):
        if dish not in self._prices:
            return False
        self._prices[dish] = price
        return True

    def join(self, student, plan):
        if student in self._members:
            return False
        self._members[student] = Member(plan, self._today)
        return True

    def set_menu(self, day, dish):
        if dish not in self._prices or not self._open(day):
            return False
        self._menu[day] = dish
        return True

    def vote(self, student, day, dish):
        if student not in self._members or dish not in self._prices or not self._open(day):
            return False
        self._votes.setdefault(day, {})[student] = dish
        return True

    def close_vote(self, day):
        if not self._open(day):
            return "-"
        votes = self._votes.pop(day, {})
        valid = [dish for who, dish in votes.items() if self._members[who].eats(day)]
        if not valid:
            return "-"
        self._menu[day] = max(self._prices, key=valid.count)
        return self._menu[day]

    def apply_leave(self, student, first, last):
        member = self._members.get(student)
        if member is None:
            return "unknown"
        if not self._today <= first <= last <= self._days:
            return "days"
        if last - first + 1 < self._least:
            return "short"
        if member.clashes(first, last):
            return "clash"
        member.add_leave(first, last)
        return "ok"

    def come_back(self, student):
        member = self._members.get(student)
        if member is None or member.leave_on(self._today) is None:
            return False
        member.cut_leave(self._today, self._least)
        return True

    def end_day(self):
        day = self._today
        if day > self._days:
            return -1
        self._today += 1
        if day not in self._menu:
            return 0
        dish = self._menu[day]
        self._served.append((day, dish, self._prices[dish]))
        return sum(m.eats(day) for m in self._members.values())

    def _charges(self, student):
        member = self._members[student]
        share = member.plan.cost(100)
        return [(day, dish, price - price * (100 - share) // 100) for day, dish, price in self._served if member.eats(day)]

    def sheet(self, student):
        if student not in self._members:
            return []
        return [f"{day}:{dish}:{cost}" for day, dish, cost in self._charges(student)]

    def bill(self, student):
        if student not in self._members:
            return -1
        return sum(cost for _, _, cost in self._charges(student))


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
