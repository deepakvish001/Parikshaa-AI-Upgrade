**Write `overCard(card)`.** It returns a real array of exactly `card.length` elements, made from a plain object of balls.

The object looks like `{length: 4, "0": 6, "2": 0}`: `length` is the number of balls, and a key is the position of a ball, counted from `0`. A ball that was not recorded has **no key at all**.

Element `i` is the runs stored under key `i`, or the string `"-"` if that key is missing. A recorded `0` stays `0`.

The program around your function builds `card`, then prints the length of your array and its elements.
