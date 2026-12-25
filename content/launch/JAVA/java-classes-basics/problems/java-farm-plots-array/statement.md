A farm has `n` plots in a row, all empty at the start. A crop needs some days of water before it is ready.

**Write the class `Farm`** (and a class `Crop` for one crop), keeping the plots in an array of `Crop`. An empty plot is `null`.

- `new Farm(int n)`.
- `int sow(int l, int r, int days)`: put a new crop that needs `days` days into every **empty** plot from `l` to `r`. Return how many were sown. Every plot gets its own crop.
- `int water(int i, int w)`: the crop in plot `i` needs `w` days less, never below `0`. Return the days it still needs, or `-1` if the plot is empty.
- `void swap(int i, int j)`: exchange what the two plots hold, also when one or both are empty.
- `int harvest()`: empty every plot whose crop needs `0` days. Return how many crops were taken.
- `int days(int i)`: the days the crop in plot `i` needs, or `-1` if it is empty.

Plots are numbered from `1`. The program around your classes is written.
