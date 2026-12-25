A night bus leaves at minute `start`. The driver radios the travel time to each next halt, one message at a time. A helpline tells callers the bus's time at the halts: first `start`, then each later halt.

**Write the generator function `halt_times(start, gaps)`** using `yield`. `gaps` is an **iterator** over the travel times. The first value is `start`, and it needs no message. Each later value is the value before it plus the next gap. When there are no more gaps, the generator ends.

It must read a gap **only when** the value that needs it is asked for: never early, never all at once.

The program around it is written for you. Every time a gap is read it prints `radio g`, and then it prints the time you gave.
