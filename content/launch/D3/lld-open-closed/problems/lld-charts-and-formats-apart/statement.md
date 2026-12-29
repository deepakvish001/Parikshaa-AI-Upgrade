**Write the charts `BarChart` and `ShareChart`, the formats `LineFormat` and `CsvFormat`, and `Exporter`**, so that every chart can be written in every format, also when one of the two is new.

In the starter each chart writes itself in both formats, and `Exporter` picks the method by asking for both classes. A new chart or a new format has no place there.

Three interfaces are given:

- `Canvas`: `title(text)` is called once and first, then `mark(label, size)` for each mark in order, and `finish()` at the end returns the finished text.
- `Chart`: `add(label, value)` adds a row. `drawOn(canvas)` calls `title` and then `mark` for each row, in the order of adding. It does not call `finish`.
- `Format`: `newCanvas()` returns a new, empty canvas.

Your classes:

- `BarChart(title)`: the size of a mark is the value of its row.
- `ShareChart(title)`: the size is the row's share of the sum of all values in percent, `value * 100 / sum`, rounded down. When the sum is `0`, every size is `0`.
- `LineFormat()`: its canvas gives `sales:a=3,b=4`, and `sales:` without marks.
- `CsvFormat()`: its canvas gives `sales;a;3;b;4`, and `sales` without marks.
- `Exporter()` starts empty:
  - `addChart(name, chart)` and `addFormat(name, format)` return true. If a chart (or a format) has this name already, they change nothing and return false. A chart and a format may share a name.
  - `export(chartName, formatName)` returns the chart in this format, or `unknown` when one of the two is missing.
  - `exportAll(chartName)` returns a list: the chart in every format, in the order in which the formats were added. For an unknown chart the list is empty.

Rows may be added after the chart was given to the exporter, and an export shows the rows of that moment. Two labels may be equal; both rows stay.

The program around your classes has a chart and two formats of its own. In Python the methods are `draw_on`, `new_canvas`, `add_chart`, `add_format` and `export_all`. In C++ `export` is a reserved word, so there the method is `exportOne`.
