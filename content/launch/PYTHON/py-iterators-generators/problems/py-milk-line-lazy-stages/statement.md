At a village dairy farm the cans come one by one from a generator `source`; each value is the litres in a can. The cans then pass through `s` stations in the given order. Each station is a pair `(name, x)`:

- `add x`: adds `x` litres to the can.
- `over x`: lets the can pass only if it has **more than** `x` litres.
- `every x`: counts the cans reaching it, and passes only the x-th, 2x-th, 3x-th, … one.
- `first x`: passes the first `x` cans that reach it and is then finished.

**Write `build(source, stations)`.** It returns a generator of the cans that come out at the end. It must pull a can from `source` only when it is needed for the next result. A finished `first` station must not pull again, and with `first 0` nothing is pulled through it.

The program around it is written for you. It asks for `m` results one by one. For each it prints the litres, or `-1` if the line has nothing more, and the number of cans pulled from `source` so far.
