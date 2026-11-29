```text
for (start; condition; change) {
    work
}
```

Ye bilkul is `while` ki tarah chalta hai:

```text
start
while (condition) {
    work
    change
}
```

To `for (int i = 1; i <= 5; i++)` ka matlab: `i = 1` rakho; har round se pehle `i <= 5` jaancho; har round ke baad `i++` karo. Body i = 1, 2, 3, 4, 5 ke liye chalti hai, yaani **5 baar**.

Udaharan 1 `n` ke table ki pehli 5 lines chhaapta hai. n = 7 ke liye lines `7 x 1 = 7` se `7 x 5 = 35` tak.

`for` line me bana variable, jaise `int i`, **sirf loop ke andar maujood hai**. Band `}` ke baad `i` use karna compile error hai. Baad me value chahiye to `i` loop se pehle declare karo.

**Kitne round?** `i = a; i <= b; i++` ke liye `b − a + 1`. `i = a; i < b; i++` ke liye `b − a`. Chalane se pehle round ginna off-by-one bugs ka sabse accha bachaav hai, jo agle chapter ka vishay hai.
