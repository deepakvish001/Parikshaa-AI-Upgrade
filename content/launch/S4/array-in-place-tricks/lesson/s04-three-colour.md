Meena sells bangles at a fair in Jaipur. Her tray mixes 3 colours, written as 0 (red), 1 (green) and 2 (gold). She wants reds first, then greens, then golds, in 1 pass and with no second tray. This is the **three-colour partition**, also called the Dutch national flag problem.

3 pointers split the array into 4 parts:

| part | holds |
|---|---|
| `a[0..low-1]` | 0s, final |
| `a[low..mid-1]` | 1s, final |
| `a[mid..high]` | not seen yet |
| `a[high+1..n-1]` | 2s, final |

Start with `low = mid = 0` and `high = n - 1`. Look at `a[mid]` while `mid <= high`:

- **0:** swap it with `a[low]`. Then move both `low` and `mid` up.
- **1:** it is in the right part already. Move `mid` up.
- **2:** swap it with `a[high]`, and move `high` down. Do **not** move `mid`. The value that came from `high` has not been seen yet.

Why can `mid` move after a swap with `low`? The cell `a[low]` was seen already, so it holds a 1, or it is `a[mid]` itself. Either way, the value that lands at `mid` belongs there.

Each step shrinks the unseen part by 1: at most n steps, O(n) time and O(1) extra memory. The same split around any value p ("less", "equal", "more") powers a 3-way quicksort.
