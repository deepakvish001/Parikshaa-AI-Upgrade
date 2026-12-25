The drama club and the music club keep sign-up sheets for the college fest. A student writes their roll number **once for every slot** they take, so a number may appear many times on a sheet. The sheets are in no order.

Say a roll number is `x` times on the drama sheet and `y` times on the music sheet. Four new lists hold it this many times:

- `either`: the larger of `x` and `y`,
- `both`: the smaller of `x` and `y`,
- `onlyDrama`: `x - y`, or `0` if that is negative,
- `unmatched`: the difference between `x` and `y`, whichever is larger.

**Write the function `compareLists(drama, music)`** that returns the four lists in a `Lists` object, in this order, each sorted from small to large. The program around it prints the length and the sum of every list.
