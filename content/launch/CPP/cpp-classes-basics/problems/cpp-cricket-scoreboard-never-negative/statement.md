In a street cricket match the umpire sometimes adds runs and sometimes takes runs back as a correction. A team total must **never go below zero**.

**Write the class `Scoreboard`.** A new scoreboard shows `0` runs. It has:

- `bool change(int delta)`: adds `delta` to the total. If the total would become negative, the change is refused: nothing is added and it returns `false`. Otherwise it returns `true`.
- `int runs() const`: the total now.
- `int refused() const`: how many changes this scoreboard has refused.

Keep the numbers `private`, so that only these methods can touch them. The program around the class is written for you. It makes **two** scoreboards, one for each team, and sends every change to one of them.
