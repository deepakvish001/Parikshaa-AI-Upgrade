Digits (`0` se `9`) ke triangle me `r` rows hain; row `i` me `i` numbers. **Path** top se shuru hota hai aur har step me **lower-left** ya **lower-right** padosi par jaata hai, bottom row tak. Har row me cells `0` se numbered hain, to cell `col` ke neeche wale cells `col` aur `col + 1` hain.

```text
    3
   1 4
  5 2 0
```

Yahan 4 paths `3, 1, 5`, `3, 1, 2`, `3, 4, 2`, `3, 4, 0` hain, sums 9, 6, 9 aur 7.

**`t` triangles me se har ek ke target `S` ke liye print karo ki kitne top se bottom paths ka jod theek `S` hai** (koi na ho to `0`). Kisi row me alag cell se guzarne wale paths alag hain, sum barabar ho tab bhi.

Recursive function `ways(row, col, need)` likho jo lautaaye ki cell `(row, col)` se neeche ke kitne paths ka jod theek `need` hai. Jawab `ways(0, 0, S)` hai. Triangle me zyada se zyada `131072` paths (`2^(r−1)`) aur aise zyada se zyada `5` triangles, isliye har path try karna kaafi tez hai.
