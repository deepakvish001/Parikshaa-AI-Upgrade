from abc import ABC, abstractmethod


class Row:
    def __init__(self, name, amount):
        self.name, self.amount = name, amount


class Exporter(ABC):
    def __init__(self, per_page):
        pass  # TODO

    @abstractmethod
    def header(self, page):
        """The first line of a page."""

    @abstractmethod
    def row(self, number, name, amount):
        """The line of one row."""

    @abstractmethod
    def footer(self, count, sum):
        """The last line of a page."""

    def keeps(self, name, amount):
        return True

    def export_rows(self, rows):
        return []


class CsvExporter(Exporter):
    def header(self, page):
        return ""

    def row(self, number, name, amount):
        return ""

    def footer(self, count, sum):
        return ""


class TextExporter(Exporter):
    def __init__(self, per_page, least):
        super().__init__(per_page)

    def header(self, page):
        return ""

    def row(self, number, name, amount):
        return ""

    def footer(self, count, sum):
        return ""


# ---- The program around your classes. ----
class TagExporter(Exporter):
    def header(self, page):
        return f"[h {page}]"

    def row(self, number, name, amount):
        return f"[r {number} {name} {amount}]"

    def footer(self, count, sum):
        return f"[f {count} {sum}]"

    def keeps(self, name, amount):
        return amount % 2 == 0


def main():
    rows, exporter = [], CsvExporter(3)
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "row":
            rows.append(Row(a[0], int(a[1])))
        elif name == "clear":
            rows.clear()
        elif name == "csv":
            exporter = CsvExporter(int(a[0]))
        elif name == "text":
            exporter = TextExporter(int(a[0]), int(a[1]))
        elif name == "tags":
            exporter = TagExporter(int(a[0]))
        else:
            for text in exporter.export_rows(rows):
                print(text)


main()
