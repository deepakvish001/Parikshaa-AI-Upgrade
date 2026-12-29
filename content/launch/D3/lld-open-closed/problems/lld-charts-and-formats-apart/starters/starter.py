class Canvas:
    def title(self, text):
        raise NotImplementedError

    def mark(self, label, size):
        raise NotImplementedError

    def finish(self):
        raise NotImplementedError


class Chart:
    def add(self, label, value):
        raise NotImplementedError

    def draw_on(self, canvas):
        raise NotImplementedError


class Format:
    def new_canvas(self):
        raise NotImplementedError


def as_line(title, rows):
    return title + ":" + ",".join(f"{label}={size}" for label, size in rows)


def as_csv(title, rows):
    return ";".join([title] + [f"{label};{size}" for label, size in rows])


class BarChart(Chart):
    def __init__(self, title):
        self.title, self.rows = title, []

    def add(self, label, value):
        self.rows.append((label, value))

    def draw_on(self, canvas):
        pass  # TODO

    def line(self):
        return as_line(self.title, self.rows)

    def csv(self):
        return as_csv(self.title, self.rows)


class ShareChart(Chart):
    def __init__(self, title):
        self.title, self.rows = title, []

    def add(self, label, value):
        self.rows.append((label, value))

    def draw_on(self, canvas):
        pass

    def shares(self):
        total = sum(value for _, value in self.rows)
        return [(label, value * 100 // total if total else 0) for label, value in self.rows]

    def line(self):
        return as_line(self.title, self.shares())

    def csv(self):
        return as_csv(self.title, self.shares())


class LineFormat(Format):
    def new_canvas(self):
        return None


class CsvFormat(Format):
    def new_canvas(self):
        return None


class Exporter:
    def __init__(self):
        self.charts, self.formats = {}, {}

    def add_chart(self, name, chart):
        if name in self.charts:
            return False
        self.charts[name] = chart
        return True

    def add_format(self, name, format):
        if name in self.formats:
            return False
        self.formats[name] = format
        return True

    def export(self, chart_name, format_name):
        chart, format = self.charts.get(chart_name), self.formats.get(format_name)
        if isinstance(chart, (BarChart, ShareChart)):
            if isinstance(format, LineFormat):
                return chart.line()
            if isinstance(format, CsvFormat):
                return chart.csv()
        return "unknown"

    def export_all(self, chart_name):
        return [self.export(chart_name, name) for name in self.formats] if chart_name in self.charts else []


# ---- The program around your classes. ----
class RunningChart(Chart):
    def __init__(self, title):
        self.name, self.rows = title, []

    def add(self, label, value):
        self.rows.append((label, value))

    def draw_on(self, canvas):
        canvas.title(self.name)
        total = 0
        for label, value in self.rows:
            total += value
            canvas.mark(label, total)


class TagFormat(Format, Canvas):
    def new_canvas(self):
        return TagFormat()

    def title(self, text):
        self.text = f"<{text}>"

    def mark(self, label, size):
        self.text += f"[{label}|{size}]"

    def finish(self):
        return self.text


class PeakFormat(Format, Canvas):
    def new_canvas(self):
        return PeakFormat()

    def title(self, text):
        self.text, self.best, self.most = text, "", -1

    def mark(self, label, size):
        if size > self.most:
            self.best, self.most = label, size

    def finish(self):
        return f"{self.text}^{self.best}"


def main():
    exporter = Exporter()
    charts = {}
    chart_kinds = {"bar": BarChart, "share": ShareChart, "running": RunningChart}
    format_kinds = {"line": LineFormat, "csv": CsvFormat, "tag": TagFormat, "peak": PeakFormat}
    for _ in range(int(input())):
        command, *a = input().split()
        if command in chart_kinds:
            chart = chart_kinds[command](a[1])
            charts.setdefault(a[0], chart)
            print("yes" if exporter.add_chart(a[0], chart) else "no")
        elif command in format_kinds:
            print("yes" if exporter.add_format(a[0], format_kinds[command]()) else "no")
        elif command == "row":
            charts[a[0]].add(a[1], int(a[2]))
        elif command == "export":
            print(exporter.export(a[0], a[1]))
        else:
            print(" ".join(exporter.export_all(a[0])) or "-")


main()
