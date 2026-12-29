## Samasya

**"record 3, column age" ko us cell ke naam mein badlo jo clerk ko screen par dikhta hai.**

```text
Input
2
{"rows": [["name", "class", "age"], ["Asha", "6", "11"], [], ["Imran", "6", "41"], ["Lobsang", "7", "12"]], "first_row": 4, "first_col": 1, "faults": [[1, "age"], [2, null]]}
{"rows": [["Adm. No", "name"], ["118", ""]], "first_row": 1, "first_col": 2, "faults": [[0, "name"]]}

Output
["C7", "8:8"]
["C2"]
```

Hissa row 4 se header ke saath shuru hota hai. Row 5 Asha hai, row 6 khaali aur row 7 Imran, jo record 1 hai. Uski age teesre column mein hai, isliye cell `C7` hai. Poori row ki galti `8:8` deti hai.

## Samasya samjho

- `first_row` `rows` ki pehli line ka number hai, chahe wo line khaali ho.
- Bina heading wale column ka bhi ek letter hota hai.
- Records header ke baad 0 se gine jaate hain.

> **Note:** Clerk aksar filter lagakar rakhte hain. Filter mein bhi row numbers sahi rehte hain, par dikhti lines ki ginti nahi.

## Hal tak pahuncho

### Example 1: sheet jo `B2` se shuru hoti hai

Row 2 header hai jismein `name` aur `age` hain, row 3 khaali, row 4 ek bachcha. Record 0 matlab row 4. `age` column 2 + 1 = 3 hai, yaani `C`. Jawab `C4` hai.

**Kyun ye example?** Ek khaali line aur ek khaali column hi seedhi ginti ko dono taraf se galat karne ke liye kaafi hain.

### Brute force

Har fault ke liye phir se upar ki line se shuru karo aur bhari lines gino jab tak record na aaye. Sahi hai, par chaalees faults sheet ko chaalees baar padhte hain.

### Optimal

Pehle lines ko number do, phir khaali lines hatao, aur row number aur cells ke pairs rakho. Har heading se uske column number ka dict banao. Ab har fault do lookup hai. Letters ke liye 1 ghatao, 26 se divide karo, remainder ko letter banao, aur quotient ke saath aage badho.

## Code likho

Input padho, `cell_names` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s + f) per case for s cells and f faults hai aur extra space O(s) hai.

Aam galti: Record ke index mein ek fixed number jod dena. Apni saaf test file par chalta hai, aur pehli khaali line ke baad galat ho jaata hai.

**Koi bhi line hatane se pehle har line ko uska number do.**
