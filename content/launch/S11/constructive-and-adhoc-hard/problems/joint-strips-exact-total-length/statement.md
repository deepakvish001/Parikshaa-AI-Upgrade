An architect has `n` wall panels with heights `1, 2, ..., n` centimetres, one of each. She will stand all of them in one straight row, side by side, in any order she likes.

Every joint between two neighbouring panels is sealed with a brass strip. A strip can only be as tall as the **shorter** of the two panels it joins. So a row has `n−1` strips.

She has exactly `S` centimetres of strip and wants to use **all of it, no more and no less**.

**Give an order of the panels whose strips have total length exactly `S`, or say that there is none.** Any such order is accepted.

Write the function `jointStrips(n, S)` (in Python and C: `joint_strips`) that returns the panel heights from left to right, or an empty list (in C: `NULL`) if no order works.
