Hamare shehar ke ek purane mandir ki seedhiyon par ek mural hai: **numbers ka ek triangle**. Isme `r` rows hain. Row `1` me ek number hai, row `2` me do, aur row `i` me `i` numbers, har ek `0` se `9` tak ka ek digit.

Ek yaatri ka **raasta** upar ke akele number se shuru hota hai. Ek row ke number se raasta agli row me uske do padosiyon me se ek par neeche utarta hai: **lower-left** ya **lower-right**. Ye tab tak chalta hai jab tak wo neeche wali row par na khada ho. Agar har row ke cells ko baayen se `0` se number karein, to cell `col` ke neeche ke do padosi agli row ke cell `col` aur cell `col + 1` hain.

```text
    3
   1 4
  5 2 0
```

Is triangle me 4 raaste hain: `3, 1, 5`, `3, 1, 2`, `3, 4, 2` aur `3, 4, 0`. Unke jod 9, 6, 9 aur 7 hain.

Tumhe `t` triangles milte hain, har ek ke saath ek target `S`. **Har triangle ke liye print karo ki kitne upar-se-neeche raaston ka jod theek `S` hai.** Do raaste alag hain agar wo kam se kam ek row me alag cell se guzarte hain, chahe unke jod ek jaise hon. Agar koi raasta `S` tak nahi judta, to `0` print karo.

Ek recursive function `ways(row, col, need)` likho jo lautaye ki cell `(row, col)` se neeche wali row tak kitne raaston ka jod theek `need` hai. Ek triangle ka jawab `ways(0, 0, S)` hai.

`r` rows wale triangle me `2^(r−1)` raaste hain, yahan zyada se zyada `131072`, aur poore input me aise zyada se zyada `5` triangles hain. Is recursion se har raasta aazmana kaafi tez hai.
