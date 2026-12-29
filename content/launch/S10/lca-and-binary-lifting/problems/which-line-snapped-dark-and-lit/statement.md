For each report, count the lines that could be the single snapped one.

`n` poles form a tree. Pole `1` is the substation. Every other pole `i` gets power through one line from pole `parent[i]`; call it line `i`. If line `i` snaps, pole `i` and every pole drawing power through it go dark. All other poles stay lit.

A report lists some **dark** poles and some **lit** poles. Exactly one line is believed snapped. A report can be wrong, so that no line fits it.

**Return the number of lines for which every reported dark pole is dark and every reported lit pole is lit.** Reports are separate from each other.

Write the function `suspectLines(n, parent, reports)` (in Python and C: `suspect_lines`) that returns one count for every report.
