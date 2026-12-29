**Find how many different plates a student can make**, modulo `1000000007` (the remainder after dividing by it).

- There are `k` types of thali. A student first picks **one** type.
- A type has some sections, such as dal or sweet. The student takes **exactly one dish from every section** of that type.
- A section has `c` dishes to choose from. If `c` is `0`, the section is finished, so no full plate of that type can be made.
- Two plates are different if the thali type differs, or the dish in at least one section differs. Two types never count as the same, even if their sections look alike.

Write the function `countPlates(thalis)` (in Python and C: `count_plates`). Each entry of `thalis` is the list of dish counts of one type.
