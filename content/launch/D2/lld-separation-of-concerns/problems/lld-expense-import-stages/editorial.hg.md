## Samasya

**Har row ke liye batao wo kahan ruki, aise stages ke saath jo ek ek karke badle ja sakein.**

```text
Input          Output
6              2 parse number
row 3 tea 40   3 parse columns
row x tea 10   saved 2 parse 2 check 0 save 0
row 7 tea      0 0 0
row 5 bus 90
run
sum
```

`x` number nahi hai aur `7 tea` mein do words hain, isliye dono `parse` par rukti hain. Row 1 aur 4 saare stages paar karti hain.

## Samasya samjho

- `columns` aur `number` text ki baat hai, isliye inhe sirf `RowParser` kehta hai.
- `day` aur `amount` niyam ki baat hai, isliye inhe sirf `Check` kehta hai.
- `refused` importer tab kehta hai jab store false return karta hai.
- Report har row ke baare mein theek ek baar sunti hai.

> **Note:** Stages ka kram bhi ek niyam hai, aur wo importer ke ek method mein hai.

## Hal tak pahuncho

### Example 1: chhoti dukaan ki chai list

Check 100 rupaye tak chalne deta hai aur store mein ek ki jagah hai. Row `2 tea 30` save hoti hai. Row `40 tea 30` parse hoti hai, aur check `day` kehta hai. Row `3 tea 500` ko `amount` milta hai. Row `4 tea 20` sahi hai, par store bhara hai, isliye `save refused`.

**Kyun ye example?** Teen rows do alag stages mein fail hoti hain, aur koi bhi kharab text nahi hai.

### Brute force

Ek loop rakho aur bahar ek catch. Kharab rows ki ginti sahi aati hai, par koi nahi bata sakta ki typing ki galti thi ya store bhara tha. Naya niyam ya nayi report usi loop ko badalti hai.

### Optimal

Har stage ek sawaal ka jawab deta hai aur agle ke baare mein kuch nahi jaanta. Importer ke paas chaaron hisse hain, wo unse kram mein poochta hai aur pehli mana par row ko rok deta hai. Naye check, store aur report constructor se aate hain.

```text
                      Importer
                       run(rows)
      +----------+--------+---------+-----------+
      v          v                  v           v
  RowParser  «interface»      «interface»   «interface»
   parse       Check          ExpenseStore    Report
     |        problem            save       saved, failed
     v        ^     ^             ^           ^      ^
   Parsed     |     |             |           |      |
        LimitCheck BanCheck    RoomStore LineReport SumReport
                   (program)   (program)            (program)
```

## Code likho

Ek `Importer` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a file hai aur extra space O(n) hai.

Aam galti: Day ko parser mein check karna, kyunki number wahin padha ja raha hai. Phir error ka stage galat hota hai, aur doosra check wo row chalne nahi de sakta jo parser phenk chuka hai.

**Error us stage ka hota hai jise wajah pata hai.**
