from abc import ABC, abstractmethod


class Report(ABC):
    @abstractmethod
    def title(self):
        """The name of the report."""

    @abstractmethod
    def body(self):
        """The list of lines between the title and the end."""

    def render(self):
        if not hasattr(self, "_first"):
            self._first = self.body()
        body = self._first
        lines = [f"{i}. {text}" for i, text in enumerate(body, 1)] or ["nothing to report"]
        return [f"== {self.title()} ==", *lines, f"-- {len(body)} lines --"]


class SalesReport(Report):
    def __init__(self):
        self._sums = {}

    def title(self):
        return "sales"

    def body(self):
        return [f"{item} {total}" for item, total in self._sums.items()]

    def add_sale(self, item, amount):
        self._sums[item] = self._sums.get(item, 0) + amount


class AbsentReport(Report):
    def __init__(self, names):
        self._names = list(names)
        self._here = set()

    def title(self):
        return "absent"

    def body(self):
        return [name for name in self._names if name not in self._here]

    def present(self, name):
        self._here.add(name)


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
