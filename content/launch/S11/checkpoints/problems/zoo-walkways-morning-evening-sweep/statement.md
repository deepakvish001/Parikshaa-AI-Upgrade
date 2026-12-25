A zoo has `n` enclosures and `m` walkways. Each walkway joins two different enclosures and can be walked both ways. The zoo may be in several separate parts.

Every walkway must be swept once a day, either in the **morning** (`M`) or in the **evening** (`E`).

An enclosure that touches **two or more** walkways is busy. The zoo wants every busy enclosure to touch at least one morning walkway **and** at least one evening walkway. An enclosure with fewer than two walkways has no demand.

**Give each walkway a shift so that every busy enclosure gets both, or report that it cannot be done.** Any valid choice is accepted.

Write the function `splitShifts(n, roads)` (in Python and C: `split_shifts`). It returns a string of `m` letters `M` or `E`, where letter `i` is the shift of walkway `i`, or the text `-1`.
