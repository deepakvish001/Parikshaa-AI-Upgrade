Given two gate pass codes `a` and `b` as Strings, say whether they are one object, equal text, or different.

**Write `static String compare(String a, String b)`.** Return the first of these that is true:
- `SAME`: `a` and `b` are **one object**
- `EQUAL`: two objects with exactly the same text
- `CASE`: the texts differ only in capital and small letters
- `DIFF`: anything else

The program makes `a` and `b` in one of four ways before it calls you:
- `typed x y`: two new String objects with the texts `x` and `y`
- `share x`: `b` is the same reference as `a`
- `copy x`: `b` is `new String(a)`
- `pool x y`: both are passed through `intern()`, so equal texts become one object from the String pool
