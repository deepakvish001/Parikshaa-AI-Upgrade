A scorer's tablet sends the balls of an innings as a plain object, not as an array. It looks like `{length: 4, "0": 6, "2": 0}`: `length` is the number of balls, and a key is the position of a ball, counted from `0`. A ball that the scorer did not record has **no key at all**.

**Write `overCard(card)`.** It returns a real array of exactly `card.length` elements. Element `i` is the runs stored under key `i`, or the string `"-"` if that key is missing. A recorded `0` stays `0`.

The program around your function builds `card`, then prints the length of your array and its elements.
