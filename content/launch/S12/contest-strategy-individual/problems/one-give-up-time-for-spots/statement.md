**Choose one give-up time `C` to make the number of catches largest. Among those, make the minute of the last catch earliest. Among those, take the smallest `C`.** Print the catches, that minute and `C`.

- A fishing derby lasts `T` minutes. You visit `n` spots **in the given order**.
- At spot `i` the fish bites after exactly `need[i]` minutes of waiting, but you do not know this in advance.
- `C` is a positive whole number fixed before the start.
- At each spot you wait until the fish bites or until `C` minutes have passed.
- If `need[i] ≤ C` you catch the fish after `need[i]` minutes; otherwise you spend `C` minutes and move on.
- A catch counts only if it happens by minute `T`.

Write the function `bestGiveUp(T, need)` (in Python and C: `best_give_up`).
