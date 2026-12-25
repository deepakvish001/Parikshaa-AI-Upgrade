A colony holds a rangoli contest in every lane for Diwali. Each entry has a `name` and a `score`; penalties can make a score **negative**. The winner of a lane has the highest score. If several have it, the entry that comes **first** wins. A lane may have no entries.

**Write the function `champion(entries)`.** It returns the winning entry object. For a lane with no entries it must **throw a `TypeError`**.

`entries` is **not an array**. It is a sealed register with a single method, `entries.reduce(...)`, which takes the same arguments and behaves like the array method. You cannot loop over it or index it.

The program around your function is written for you. It prints the winner's name and score, or `no entry` when it catches a `TypeError`.
