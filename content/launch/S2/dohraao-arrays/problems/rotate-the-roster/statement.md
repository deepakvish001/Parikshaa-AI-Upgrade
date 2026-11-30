Coach Nirmala runs evening nets for a cricket club in Chennai. She keeps the **batting order** as a row of names. Each evening she **turns** the order so that a different batter goes in first.

One turn **left** (`L`) moves every name one place towards the front of the row, and the first name goes to the end. One turn **right** (`R`) moves every name one place towards the end of the row, and the last name comes to the front.

The club software keeps a turn counter `k` for every team, and it has never been reset, so `k` can be as big as `10^18`. All turns of one team go in the same direction.

You get `t` teams. **For each team, print its batting order after `k` turns in its direction.**

If `k` is 0, the order does not change. Two batters can have the same name; each name keeps its own place in the turning row. Print each order on one line, with single spaces between the names.

The starter code gives only the skeleton. You write the reading, the solving and the printing.
