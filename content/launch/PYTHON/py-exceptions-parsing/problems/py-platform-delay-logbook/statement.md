A station master keeps one log line for every train movement, like `09:15 12951 ARR 7`: time, train number, event and minutes of delay.

**Write the function `summarise(lines)`.** It returns the report as a list of strings. A line is **bad** for the first reason that applies:

1. `words`: it does not have exactly 4 words;
2. `time`: not `HH:MM` with two digits each, hours `00`-`23`, minutes `00`-`59`;
3. `train`: not exactly 5 digits;
4. `event`: not `ARR` or `DEP`;
5. `delay`: not made of digits only;
6. `order`: its time is earlier than the time of the last **good** line.

Every other line is good. The report holds, in this order:

- `good G bad B`;
- for each reason that happened, in the order of the list above, `REASON COUNT`;
- for each train with a good line, in increasing train number, `TRAIN COUNT TOTAL WORST`: its good lines, the sum of their delays and the largest delay.
