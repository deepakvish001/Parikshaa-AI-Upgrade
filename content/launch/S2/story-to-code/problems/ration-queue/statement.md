In a village near Jaipur, the ration shop has **one counter**. Mohan Lal, the shopkeeper, weighs the wheat, rice and sugar for one family at a time, and every family takes exactly `s` minutes.

The shop has a token machine. When a person arrives, the machine prints their arrival time: the number of minutes since the machine was switched on. People stand in one line in the order they arrived, and the times never go down.

The counter works like this:

- the counter serves **one person at a time**, in line order;
- a person can start only when they **have arrived** and the counter is **free**;
- if the counter is free and nobody is there, it **waits** (it stays idle) until the next person comes;
- a person who starts at time `x` leaves the counter at time `x + s`.

A person's **wait** is the time they stand in the line before Mohan Lal starts on them. That is `finish − arrival − s`.

**For every person, print the time they leave the counter. Then print the longest wait of anyone.**

Write two functions:

- `finishTimes(arrive, s)` gets the array of arrival times and `s`, and returns a new array with the finish time of each person, in line order;
- `longestWait(arrive, finish, s)` returns the longest wait.

The program around them reads the input, prints the finish times on one line with single spaces, and the longest wait on the next line.

If nobody ever waits, the longest wait is 0. People who arrive at the same minute are served in input order. Times can grow large: `5 · 10^4` people who each take `10^9` minutes finish near `5 · 10^13`, which does not fit in a 32-bit `int`.
