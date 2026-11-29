Raju bhaiya runs a medical store near the bus stand. The wall behind the counter has `n` shelves, but they are not alike: an old shelf holds only two boxes, the long new one holds hundreds, and one shelf is often **empty**. Every box has a medicine code.

When a customer comes, the pharmacist calls out a question like "**shelf 3, box 2**": give the `p`-th box from the left on shelf `s`. Raju bhaiya's new helper does not know the shelves yet, so he wants a program that answers every question.

**For each question, which medicine code is it, or is there no such box?**

Write the function `itemAt(shelves, s, p)`. It gets all the shelves (a list of lists, each shelf with its own length), a shelf number `s` and a position `p`, both counted from 1. It returns the code of that box, or -1 if shelf `s` has fewer than `p` boxes. The program prints `OUT` for -1.

- Shelves can have **different lengths**, and a shelf can be empty.
- `p` can be bigger than the number of shelves; only the length of shelf `s` matters.
