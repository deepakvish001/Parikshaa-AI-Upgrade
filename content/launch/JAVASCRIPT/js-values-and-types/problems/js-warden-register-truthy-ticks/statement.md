Hostel boys fill the night register in their own strange ways: some write `true`, some a number, some a word, some leave it `undefined`. The warden's program counts a boy as present when JavaScript treats his entry as true in an `if`.

**Write the function `tally(entries)`** that takes an array and returns an array of two numbers:
1. how many entries are truthy;
2. the position (counting from `1`) of the first falsy entry, or `0` if there is none.

The program around your function is written for you. It handles several nights.
