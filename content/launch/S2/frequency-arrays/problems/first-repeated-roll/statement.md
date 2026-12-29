You get `n` scanned roll numbers, each from `1` to `1000000`, in the order they were scanned. **Which roll number is the first one to be scanned for the second time?**

Walk the scans in the order they happened. The answer is the roll number of the earliest scan that repeats a roll number seen before. If no roll number is scanned twice, print `-1`.

Write the function `firstRepeated(rolls)`. It returns the roll number, or `-1`. The code that reads the input and prints the answer is already written.

Note: this is not the smallest repeated roll number. In `3 8 5 8 3`, the answer is `8`, because the second `8` comes before the second `3`.
