Meera and Kabir play with a recording of a raga, written as a string `s`, one letter for each note. The **count** of a phrase is the number of places in `s` where it appears as a run of consecutive notes (places may overlap).

A round starts with the phrase made of the notes from position `l` to position `r`. The two take turns, Meera first. In a turn the player adds **one note in front** of the phrase. The new phrase must still appear somewhere in `s`. The player then scores points equal to the count of the new phrase. The round ends when no note can be added. A player who can add a note must add one.

Each player wants to make **own points minus the other player's points** as large as possible, and both play perfectly.

**For each of the `q` rounds, find the final value of Meera's points minus Kabir's points.** Rounds are independent.

Write the function `duelScores(s, rounds)` (in Python and C: `duel_scores`) that returns these values.
