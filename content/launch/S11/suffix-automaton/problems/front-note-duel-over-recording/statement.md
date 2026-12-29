A recording is a string `s`, and the **count** of a phrase is the number of places in `s` where it appears as consecutive letters (places may overlap). A round starts with the letters from position `l` to `r`. **For each of the `q` rounds, find the final value of Meera's points minus Kabir's points.**

- The two take turns, Meera first.
- In a turn the player adds **one letter in front** of the phrase. The new phrase must still appear in `s`.
- The player then scores the count of the new phrase.
- The round ends when no letter can be added. A player who can add one must.
- Each player wants **own points minus the other's** to be as large as possible, and both play perfectly.

Rounds are independent.

Write the function `duelScores(s, rounds)` (in Python and C: `duel_scores`) that returns these values.
