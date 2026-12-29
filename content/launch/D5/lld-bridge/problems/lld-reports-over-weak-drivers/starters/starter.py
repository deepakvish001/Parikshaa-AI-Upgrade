class Row:
    def __init__(self, day, item, amount):
        self.day, self.item, self.amount = day, item, amount


class Driver:
    def save(self, row):
        raise NotImplementedError

    def read_all(self):
        raise NotImplementedError

    def can(self, skill):
        raise NotImplementedError

    def read_days(self, first, last):
        raise NotImplementedError

    def sum_days(self, first, last):
        raise NotImplementedError


class Report:
    def __init__(self, driver):
        pass  # TODO

    def record(self, day, item, amount):
        pass

    def rows_between(self, first, last):
        return []

    def total_between(self, first, last):
        return 0

    def lines(self, first, last):
        raise NotImplementedError


class TotalReport(Report):
    def lines(self, first, last):
        return []


class TopReport(Report):
    def __init__(self, driver, count):
        super().__init__(driver)

    def lines(self, first, last):
        return []


# ---- The program around your classes. ----
class Shelf(Driver):
    def __init__(self, name, skills):
        self.name, self.skills, self.rows = name, skills, []

    def save(self, row):
        self.rows.append(row)

    def can(self, skill):
        return skill in self.skills

    def read_all(self):
        print(self.name, "readAll", len(self.rows))
        return self.rows

    def days(self, skill, first, last):
        if skill not in self.skills:
            raise ValueError("this driver cannot " + skill)
        return [row for row in self.rows if first <= row.day <= last]

    def read_days(self, first, last):
        found = self.days("days", first, last)
        print(self.name, "readDays", len(found))
        return found

    def sum_days(self, first, last):
        found = self.days("sum", first, last)
        print(self.name, "sumDays")
        return sum(row.amount for row in found)


def show(rows):
    print(" ".join(f"{r.day}/{r.item}/{r.amount}" for r in rows) or "-")


def main():
    drivers, reports = {}, {}
    for _ in range(int(input())):
        name, key, *a = input().split()
        if name == "driver":
            skills = {"none": [], "both": ["days", "sum"]}.get(a[0], [a[0]])
            drivers[key] = Shelf(key, set(skills))
        elif name == "learn":
            drivers[key].skills.add(a[0])
        elif name == "total":
            reports[key] = TotalReport(drivers[a[0]])
        elif name == "top":
            reports[key] = TopReport(drivers[a[0]], int(a[1]))
        elif name == "sale":
            reports[key].record(int(a[0]), a[1], int(a[2]))
        elif name == "lines":
            print(" ".join(reports[key].lines(int(a[0]), int(a[1]))) or "-")
        elif name == "rows":
            show(reports[key].rows_between(int(a[0]), int(a[1])))
        elif name == "sum":
            print(reports[key].total_between(int(a[0]), int(a[1])))
        else:
            show(drivers[key].rows)


main()
