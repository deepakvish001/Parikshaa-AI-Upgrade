from abc import ABC, abstractmethod


class Row:
    def __init__(self, name, amount):
        self.name, self.amount = name, amount


class Exporter(ABC):
    def __init__(self, per_page):
        self._per_page = per_page
        self._number = 0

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
        kept = [r for r in rows if self.keeps(r.name, r.amount)]
        lines = []
        for start in range(0, max(1, len(kept)), self._per_page):
            part = kept[start:start + self._per_page]
            lines.append(self.header(start // self._per_page + 1))
            for r in part:
                self._number += 1
                lines.append(self.row(self._number, r.name, r.amount))
            lines.append(self.footer(len(part), sum(r.amount for r in part)))
        return lines


class CsvExporter(Exporter):
    def header(self, page):
        return "name,amount"

    def row(self, number, name, amount):
        return f"{name},{amount}"

    def footer(self, count, sum):
        return f"#{count},{sum}"


class TextExporter(Exporter):
    def __init__(self, per_page, least):
        super().__init__(per_page)
        self._least = least

    def header(self, page):
        return f"Page {page}"

    def row(self, number, name, amount):
        return f"{number}. {name} {amount}"

    def footer(self, count, sum):
        return f"{count} rows, {sum} rupees"

    def keeps(self, name, amount):
        return amount >= self._least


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
