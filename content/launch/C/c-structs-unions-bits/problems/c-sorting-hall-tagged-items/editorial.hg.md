## Samasya

**Tagged union par kaam kaise karein, copy par badlaav aazmaayein, aur ek member ko doosre mein badlein?**

```text
Input          Output
2 4            15
L 45           80
M 500          20
F 1            100
B 1 10 10 30
F 1
Q 2 9
```

45 g ka letter parcel ban jaata hai. Grams 45 hi rehte hain, par bulk 600 bada hai, isliye fee 80 hai.

## Samasya samjho

- `kind` batata hai ki `u` ke kis member mein asli data hai.
- `quote` ko `const` pointer milta hai, isliye wo item sirf dekh sakta hai.
- `pack` ko pointer milta hai kyunki use caller ka item badalna hai.

> **Note:** `u.letter.grams` unhi bytes par hai jin par `u.parcel.size.l`.

## Hal tak pahuncho

### Example 1: letter jiske chaaron taraf box aaya

Letter mein 70 grams hain. Parcel member mein box `5 4 3` likho: pehli field `l` wahin girti hai jahan grams the, isliye `letter.grams` padhne par ab 5 milta hai. Pehle 70 local variable mein lo, phir box likho, phir `parcel.grams = 70`, phir tag.

**Kyun ye example?** do lines ka order tay karta hai ki wazan bachega ya nahi.

### Brute force

Har item ko teeno kinds ke alag fields do. Chalta hai par memory waste hoti hai aur pata nahi chalta kaunse fields asli hain.

### Optimal

`fee` tag par switch karta hai aur sirf wahi member padhta hai, money ke liye `long long` ke saath. `quote` `Item copy = *it` se poora struct copy karta hai; union saath aata hai, isliye copy badalna safe hai. `pack` tag `LETTER` na ho to turant laut jaata hai, grams bachata hai, parcel likhta hai aur tag aakhir mein set karta hai.

## Code likho

Input padho, `fee` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: `quote` mein `const` cast hata kar item badalna, jisse baad ke saare jawab badal jaate hain.

**Padhne se pehle tag, badalne se pehle values bachao.**
