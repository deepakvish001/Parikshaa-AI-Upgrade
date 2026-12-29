Flood reports arrive one by one for a railway track measured in metres. After each report, print the number of separate flooded stretches and their total length.

A report is two numbers `l` and `r`: the track from point `l` up to point `r` is under water. Point `l` is flooded, and the water stops at point `r`. Water never goes down, so every report only adds flooded track.

Flooded track that overlaps or **touches** joins into one **stretch**: `[100, 250)` and `[250, 400)` make one stretch `[100, 400)`. A report inside already flooded track changes nothing.

**After each report, print the number of separate flooded stretches and the total length of flooded track.**

Write the function `floodReports(reports)` (in C: `add_report`, called once per report; in Python: `flood_reports`) that gives these two numbers after every report. Merging all reports again after every report is too slow when there are `2 · 10^4` reports.
