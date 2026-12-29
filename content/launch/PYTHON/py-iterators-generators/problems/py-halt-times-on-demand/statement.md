Produce a night bus's time at each halt, only when asked.

**Write the generator function `halt_times(start, gaps)`** using `yield`. `gaps` is an **iterator** over the travel times to each next halt. The first value is `start`, and it needs no message. Each later value is the value before it plus the next gap. When there are no more gaps, the generator ends.

It must read a gap **only when** the value that needs it is asked for: never early, never all at once.

The program around it prints `radio g` every time a gap is read, and then the time you gave.
