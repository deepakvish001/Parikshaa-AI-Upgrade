On counting day the ballot boxes travel to the district office along roads that form a tree. Place `1` is the district office. Every other place `i` has one road to its parent `p`, which takes `t` minutes. A place with no child is a **booth**.

A box leaves every booth at minute `0` and moves towards the office. The collector wants the boxes of **all booths to arrive at the same minute**. You may slow down a road: on the road of place `i` you may add any whole number of minutes from `0` to `c`. All boxes using that road are slowed by the same amount.

**Find the smallest total number of added minutes, summed over all roads, or -1 if the boxes cannot be made to arrive together.** Each road's added minutes are counted once, however many boxes use it.

Write the function `extraMinutes(n, parent, t, c)` (in Python and C: `extra_minutes`) that returns this number.
