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


class BarChart(Chart):
    def __init__(self, title):
        self._title, self._rows = title, []

    def add(self, label, value):
        self._rows.append((label, value))

    def draw_on(self, canvas):
        canvas.title(self._title)
        for label, value in self._rows:
            canvas.mark(label, value)


class ShareChart(Chart):
    def __init__(self, title):
        self._title, self._rows = title, []

    def add(self, label, value):
        self._rows.append((label, value))

    def draw_on(self, canvas):
        total = sum(value for _, value in self._rows)
        canvas.title(self._title)
        for label, value in self._rows:
            canvas.mark(label, value * 100 // total if total else 0)


class LineCanvas(Canvas):
    def __init__(self):
        self._title, self._marks = "", []

    def title(self, text):
        self._title = text

    def mark(self, label, size):
        self._marks.append(f"{label}={size}")

    def finish(self):
        return self._title + ":" + ",".join(self._marks)


class CsvCanvas(Canvas):
    def __init__(self):
        self._cells = []

    def title(self, text):
        self._cells.append(text)

    def mark(self, label, size):
        self._cells += [label, str(size)]

    def finish(self):
        return ";".join(self._cells)


class LineFormat(Format):
    def new_canvas(self):
        return LineCanvas()


class CsvFormat(Format):
    def new_canvas(self):
        return CsvCanvas()


class Exporter:
    def __init__(self):
        self._charts, self._formats = {}, {}

    def add_chart(self, name, chart):
        return self._charts.setdefault(name, chart) is chart

    def add_format(self, name, format):
        return self._formats.setdefault(name, format) is format

    def export(self, chart_name, format_name):
        if chart_name not in self._charts or format_name not in self._formats:
            return "unknown"
        self._done = getattr(self, "_done", {})
        if (chart_name, format_name) not in self._done:
            canvas = self._formats[format_name].new_canvas()
            self._charts[chart_name].draw_on(canvas)
            self._done[chart_name, format_name] = canvas.finish()
        return self._done[chart_name, format_name]

    def export_all(self, chart_name):
        if chart_name not in self._charts:
            return []
        return [self.export(chart_name, name) for name in self._formats]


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
