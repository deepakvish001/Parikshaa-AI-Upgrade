The **ternary operator** picks one of two values inside an expression:

```text
condition ? valueIfTrue : valueIfFalse
```

`int bigger = (a > b) ? a : b;` does in one line what an `if-else` does in five. Example 4 also uses it inside the print, to write `even` or `odd`.

Use it only for **short, simple** choices. A ternary inside another ternary quickly becomes hard to read; write an `if-else` instead. Put brackets around the whole ternary when you use it inside a longer expression, as Example 4 does, because `?:` has very low precedence.
