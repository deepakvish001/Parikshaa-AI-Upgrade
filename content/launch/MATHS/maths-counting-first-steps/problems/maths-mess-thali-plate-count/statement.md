A hostel mess offers `k` types of thali. A student first picks **one** thali type. That type has some sections, such as dal, sabzi or sweet. The student then takes **exactly one dish from every section** of that type. Each section of a type has `c` dishes to choose from. If `c` is `0`, the section is finished for the day, so no full plate of that type can be made.

Two plates are different if the thali type differs, or the dish in at least one section differs. Two types never count as the same, even if their sections look alike.

**Find how many different plates a student can make.** The number can be huge, so give the remainder after dividing by `1000000007`.

Write the function `countPlates(thalis)` (in Python and C: `count_plates`). Each entry of `thalis` is the list of dish counts of one type.
