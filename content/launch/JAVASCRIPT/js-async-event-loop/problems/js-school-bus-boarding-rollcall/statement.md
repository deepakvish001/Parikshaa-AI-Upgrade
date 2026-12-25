Children board a school bus. Each child has a name and some bags, and they all board **at the same time**.

**Write the async function `boardBus(name, bags, log)`.** It does this:

1. At once, at the moment of the call, it writes `log(name + " steps in")`.
2. For every bag `i` from 1 to `bags`: it pauses with one `await null`, then writes `log(name + " bag " + i)`.
3. It returns the string `name + " seated"`. Add no other `await`, not even on the return.

The program around it is written for you. It starts a driver who sounds the horn `t` times, one `await null` before each horn. Then it calls `boardBus` for every child in input order, without waiting for any of them, and writes each returned string when it arrives. Right after the last call it writes `doors shut`.
