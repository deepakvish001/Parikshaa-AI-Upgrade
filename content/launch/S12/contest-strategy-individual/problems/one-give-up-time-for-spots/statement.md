In a fishing derby of `T` minutes you visit `n` spots **in the given order**. At spot `i` the fish bites after exactly `need[i]` minutes of waiting, but you do not know this in advance.

So you fix one rule before the start: a give-up time `C` (a positive whole number). At each spot you wait until the fish bites or until `C` minutes have passed. If `need[i] ≤ C` you catch the fish after `need[i]` minutes; otherwise you spend `C` minutes and move on. A catch counts only if it happens by minute `T`.

**Choose `C` to make the number of catches largest. Among those, make the minute of your last catch earliest. Among those, take the smallest `C`.** Print the catches, that minute and `C`.

Write the function `bestGiveUp(T, need)` (in Python and C: `best_give_up`).
