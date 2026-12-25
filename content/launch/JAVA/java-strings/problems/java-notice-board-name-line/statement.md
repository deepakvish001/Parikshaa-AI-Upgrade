The sports teacher collected `k` lines of names for the school notice board. The typing is messy: a name may have spaces before and after it, and some lines are empty or hold only spaces.

**Write `static String noticeLine(String[] raw)`.** Remove the spaces at both ends of every line. Drop the lines that have nothing left. Join the remaining names, in the same order, with ` | ` (space, bar, space) between two names. Spaces **inside** a name stay as they are. If no name is left, return `(nobody)`.

The program reads the lines, calls your function and prints what it returns.
