Give every walkway a morning (`M`) or evening (`E`) shift so that every busy enclosure gets both, or report that it cannot be done.

- There are `n` enclosures and `m` walkways. Each walkway joins two different enclosures and works both ways. The zoo may be in several separate parts.
- An enclosure with **two or more** walkways is busy: it needs at least one morning **and** at least one evening walkway.
- An enclosure with fewer than two walkways has no demand.

Any valid choice is accepted.

Write the function `splitShifts(n, roads)` (in Python and C: `split_shifts`). **Return a string of `m` letters `M` or `E`, letter `i` for walkway `i`, or the text `-1`.**
