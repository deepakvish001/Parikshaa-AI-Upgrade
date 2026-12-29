**Print the lamp numbers in the order in which a boy lights them.**

- The first lamp is at the temple. From every lamp at most two lanes go on, left and right, each to another lamp.
- Lamps the same number of lanes from the temple form one **row**, left branches before right.
- Rows are lit one after another from the temple. For the temple row he faces left to right.
- If the row just finished had an **odd** number of lamps, he **turns around**. If even, he keeps the **same** direction.

Write `lampOrder(root)` (in Python and C: `lamp_order`) that returns them as one list.
