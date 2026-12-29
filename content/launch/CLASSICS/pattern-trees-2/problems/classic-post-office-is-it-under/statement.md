For each question, say whether office `v` lies in the area of office `u`. There are `n` offices, numbered `1` to `n`. Office `1` is the head office. Every other office reports to exactly one **parent** office, and going from parent to parent you always reach office `1`. A parent may have a larger number than the office under it.

The **area** of office `u` is `u` itself, every office that reports to `u`, every office that reports to one of those, and so on.

There are `q` questions, each with two offices `u` and `v`. **For each question, say whether office `v` lies in the area of office `u`.**

Write the function `officeInside(n, parent, queries)` (in Python and C: `office_inside`) that returns one answer for every question, in the order asked.
