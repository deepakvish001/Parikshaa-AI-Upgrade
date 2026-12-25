A village grid has `n` poles. Pole `1` is the substation. Every other pole `i` gets power through one line from pole `parent[i]`. We call it line `i`. If line `i` snaps, pole `i` and every pole that draws power through it go dark. All other poles stay lit.

The control room gets a report: some poles are **dark** and some are **lit**. It believes that exactly one line has snapped, but nobody knows which. A report can be wrong, so that no line fits it. **For each report, count the lines that could be the snapped one**, so that every reported dark pole is dark and every reported lit pole is lit.

Reports are separate from each other. Write the function `suspectLines(n, parent, reports)` (in Python and C: `suspect_lines`) that returns one count for every report.
