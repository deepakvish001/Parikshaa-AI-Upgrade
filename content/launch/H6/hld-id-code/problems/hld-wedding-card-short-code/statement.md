**Write a class `CardCodes` that turns the number of a wedding invitation into a short code for a printed card, and turns a typed code back into the number.**

Digits and letters together give 62 characters. Five of them are easily mixed up on paper and are left out: the digits `0` and `1`, the capital letters `I` and `O`, and the small letter `l`. The other 57 are the **alphabet**, in this order, worth 0 to 56:

```text
23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz
```

So `2` is worth 0, `9` is worth 7, `A` is 8, `Z` is 31, `a` is 32 and `z` is 56.

The program makes one `CardCodes(width)`.

- `encode(n)` writes `n` in base 57 with these characters, the highest place first. A code shorter than `width` gets `2`s **in front** until it has `width` characters. A longer code stays as it is.
- `decode(text)` returns the number whose code is **exactly** `text`, or `None`. It returns `None` for:
  - a text shorter than `width`, also the empty one;
  - a text with any character outside the alphabet. Nothing is corrected: `O` is not read as another letter, and `a` and `A` are different;
  - a text longer than `width` that starts with `2`, since `encode` never writes that.

No code is refused because its number is large.

**In Java, C++ and JavaScript.**

- A code of 20 characters can stand for a number far above 2^63, so `decode` returns a `BigInteger` in Java, an `optional<Big>` in C++, where `Big` is the 128-bit `__int128`, and a `BigInt` in JavaScript.
- For `None`, return `null` in Java and JavaScript, `nullopt` in C++.
- `encode` gets a `long` in Java, a `long long` in C++ and a `BigInt` in JavaScript; `width` is a plain number.
