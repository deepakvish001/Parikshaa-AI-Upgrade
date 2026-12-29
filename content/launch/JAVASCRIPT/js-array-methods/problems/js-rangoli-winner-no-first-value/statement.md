**Write the function `champion(entries)`**, which returns the entry object with the highest `score`.

Each entry has a `name` and a `score`; penalties can make a score **negative**. If several have the highest score, the entry that comes **first** wins. For an empty list of entries it must **throw a `TypeError`**.

`entries` is **not an array**. It is a sealed register with a single method, `entries.reduce(...)`, which takes the same arguments and behaves like the array method. You cannot loop over it or index it.

The program around your function is written for you. It prints the winner's name and score, or `no entry` when it catches a `TypeError`.
