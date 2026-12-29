## Samasya

**Kind ka ek badlaav un saari tiles tak pahunchao jo use istemal karti hain.**

```text
Input                Output
9                    new
define mud m 3       new
define road r 1      yes
map north 2 3 mud    mrm
set north 1 2 road   16
row north 1          5
total north          5
tax mud 2            1
cost north 2 3
cost north 1 2
```

Paanch tiles mud ko point karti hain aur ek road ko, isliye jod 16 hai. Tax mud object ko badalta hai, aur row 2 ki tile bina chhue 5 batati hai.

## Samasya samjho

- Ek naam poore run mein ek hi object ka hai. Jaane hue naam par `define` uske andar ki values badalta hai.
- `set` ek tile ki baat hai: wo us jagah ka reference badalta hai.
- Copy sirf `derive` karta hai, aur wo usi pal ki hoti hai.

> **Note:** Yahan shared object badal sakta hai, kyunki sabke liye badlaav hi to chahiye.

## Hal tak pahuncho

### Example 1: pehli baarish ke baad do maps

Sand ka cost 2 hai aur wo 1 by 3 ke ek map aur 2 by 2 ke ek map par hai. Jod 6 aur 8 hain. Baarish sand ko cost 4 ke saath phir define karti hai. Kisi tile par jaana nahi padta, aur jod 12 aur 16 hain.

**Kyun ye example?** Do maps dikhate hain ki kisi ko ye jaanne ki zaroorat nahi ki kind kaun istemal karta hai.

### Brute force

Har tile mein symbol aur cost copy karo. Tab badlaav ko har map aur har tile dhoondhni padti hai, aur jo badlaav program seedhe kind object par karta hai wo chhoot jaata hai.

### Optimal

Objects `Kinds` ke hain aur wo kisi ki jagah naya nahi rakhta. `TerrainMap` ke paas references ka grid hai, aur jab usse poochha jaaye tab wo kinds se symbol aur cost poochhta hai. Wo total yaad nahi rakhta, kyunki use pata nahi chalega ki wo kab purana hua.

```text
 TerrainMap (many) -----------> Kinds
 set, row, cost, total          define, derive, get
   |                              |
   | rows x cols tiles,           | one object for each name,
   | each a reference             | changed but never replaced
   v                              v
   +------------------------> TileKind
                              symbol(), cost()
                              change(symbol, cost)
```

## Code likho

Ek `TerrainMap` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a change, O(rows · cols) for a total hai aur extra space O(m) references and O(k) kinds hai.

Aam galti: `define` mein `kinds[name] = new TileKind(...)` likhna. Nayi tiles sahi dikhti hain, par pehle bichhi saari tiles abhi bhi purane object ko point karti hain.

**Jab sabko dikhna chahiye to shared object badlo, aur jab sirf ek ko to reference badlo.**
