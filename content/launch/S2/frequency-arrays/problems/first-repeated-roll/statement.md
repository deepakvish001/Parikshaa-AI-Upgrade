On exam day at a university in Bhopal, every student scans an admit card at the hall gate. Each card has a roll number from `1` to `1000000`. A roll number should be scanned only once. If it is scanned **a second time**, someone is using a copied card.

The scanner keeps all `n` scans in order. Ravi, the hall in-charge, wants to stop the first copied card: **which roll number is the first one to be scanned for the second time?**

Walk the scans in the order they happened. The answer is the roll number of the earliest scan that repeats a roll number seen before. If no roll number is scanned twice, print `-1`.

Write the function `firstRepeated(rolls)`. It returns the roll number, or `-1`. The code that reads the input and prints the answer is already written.

Note: this is not the smallest repeated roll number. In `3 8 5 8 3`, the answer is `8`, because the second `8` comes before the second `3`.
