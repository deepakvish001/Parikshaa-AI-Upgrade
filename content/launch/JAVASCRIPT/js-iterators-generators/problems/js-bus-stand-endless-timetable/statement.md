At a bus stand, each service leaves at minute `first` and then every `gap` minutes, with no last bus. A board shows the minutes at which some bus leaves.

**Write two generator functions.**

- `every(first, gap)` yields `first`, `first + gap`, `first + 2*gap`, ... for ever.
- `together(sources)` gets an array of endless iterables of increasing numbers. It yields every minute that appears in any of them, in increasing order, **each minute once**, for ever.

`together` must take only what is needed. For its first value it reads one value from each source. Before each later value it reads one new value from each source whose minute was just given out, and nothing else. The driver counts the reads.
