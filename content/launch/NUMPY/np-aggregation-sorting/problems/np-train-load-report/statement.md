A local train stops at `n` stations. For station `i` you know its kilometre mark `km[i]` (strictly increasing), the number of people who board, `on[i]`, and the number who get down, `off[i]`. The train starts empty. Nobody ever gets down who is not on the train.

**Write `load_report(km, on, off)`.** The three arguments are 1D integer NumPy arrays of length `n`. Return three things:

1. `load`: an array of length `n`, the people on board when the train leaves each station.
2. `gap`: an array of length `n - 1`, the kilometres between each station and the next.
3. `work`: an integer, the total **passenger-kilometres**: every person counted once for every kilometre travelled on board.
