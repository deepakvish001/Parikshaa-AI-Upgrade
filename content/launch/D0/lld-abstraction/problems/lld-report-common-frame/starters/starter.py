from abc import ABC, abstractmethod


class Report(ABC):
    @abstractmethod
    def title(self):
        """The name of the report."""

    @abstractmethod
    def body(self):
        """The list of lines between the title and the end."""

    def render(self):
        return []  # TODO


class SalesReport(Report):
    def title(self):
        return ""

    def body(self):
        return []

    def add_sale(self, item, amount):
        pass


class AbsentReport(Report):
    def __init__(self, names):
        pass

    def title(self):
        return ""

    def body(self):
        return []

    def present(self, name):
        pass


# ---- The program around your classes. ----
class VisitsReport(Report):
    def __init__(self):
        self.calls = 0

    def title(self):
        return "visits"

    def body(self):
        self.calls += 1
        return [f"asked {self.calls}"]


def main():
    names = []
    reports = {"sales": SalesReport(), "absent": AbsentReport(names), "visits": VisitsReport()}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "sale":
            reports["sales"].add_sale(a[0], int(a[1]))
        elif name == "class":
            names = a
            reports["absent"] = AbsentReport(names)
        elif name == "present":
            reports["absent"].present(a[0])
        elif name == "join":
            names.append(a[0])
        else:
            for text in reports[a[0]].render():
                print(text)


main()
