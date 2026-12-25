For Diwali, lamps are placed along the lanes of a village. The first lamp is at the temple. From every lamp at most two lanes go on, a left one and a right one, each to another lamp. Lamps that are the same number of lanes from the temple form one **row**, left branches before right branches.

One boy lights the rows one after another, starting at the temple. For the temple row he faces left to right. His direction for the next row depends on the row he has just finished:

- if that row had an **odd** number of lamps, he **turns around**;
- if it had an **even** number, he keeps the **same** direction.

Every lamp has a number. **Print the numbers in the order in which he lights them.**

Write the function `lampOrder(root)` (in Python and C: `lamp_order`) that returns them as one list.
