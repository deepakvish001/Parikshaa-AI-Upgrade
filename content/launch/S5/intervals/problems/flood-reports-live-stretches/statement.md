It is the first heavy rain of the monsoon on the Konkan railway. Track points are measured in metres from Ratnagiri station. Through the day, the gangmen send reports to the control room, one after another. A report is two numbers `l` and `r`: the track from point `l` up to point `r` is under water. Point `l` is flooded, and the water stops at point `r`. The water does not go down during the day, so every report only adds flooded track.

Flooded track that overlaps or **touches** joins into one **stretch**. If one report says `[100, 250)` and another says `[250, 400)`, there is one flooded stretch `[100, 400)`, not two. A report may also fall inside track that is already flooded; then nothing changes.

Mrs. Fernandes in the control room keeps a board that must always be right. **After each report, print the number of separate flooded stretches and the total length of flooded track.**

Write the function `floodReports(reports)` (in C: `add_report`, called once per report; in Python: `flood_reports`) that gives these two numbers after every report. Merging all reports again after every report is too slow when there are `2 · 10^4` reports.
