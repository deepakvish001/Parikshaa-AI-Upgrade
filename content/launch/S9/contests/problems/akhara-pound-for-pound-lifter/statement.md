**Find the number of the pahalwan (wrestler) with the largest score**, where the score is the lifted weight divided by the body weight.

- Pahalwan `i` lifts `lift[i]` grams and weighs `weight[i]` grams. Pahalwans are numbered from `1`.
- The score is `lift[i] / weight[i]`, taken exactly, with no rounding.
- If several have exactly the same largest score, take the lightest of them. If they also weigh the same, take the smallest number.

Write the function `strongest(n, lift, weight)` that **returns that number**.
