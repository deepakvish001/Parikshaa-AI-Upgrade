## Samasya

**Har one-way aisle ko theek ek baar kam se kam walks me cover karo, aur walks print karo.**

```text
Input   Output
4 3     2
1 2     1 3
2 3     2 1 2
2 4
```

Pehle sample me do darwazon par aane se ek zyada aisle nikalti hai, to do rounds wahan se shuru hone hi chahiye.

## Samasya samjho

- Jo round darwaze se sirf guzarta hai wo ek aane wali aur ek jaane wali aisle use karta hai.
- To jis darwaze par jaane wali aisles d zyada hain, wahan se kam se kam d rounds shuru honge.
- Jis hisse ke saare darwaze balance hain, use bhi ek round chahiye.

> **Note:** Theatre ke hisse alag alag gine jaate hain, aur bina aisle wale darwaze chhod diye jaate hain.

## Hal tak pahuncho

### Example 1: ek extra jodi aur ek loop

Aisles 1 se 2, 2 se 3, 3 se 2 lo. Darwaze 1 par ek extra jaane wali aur darwaze 2 par ek extra aane wali aisle hai. 2 se 1 ek nakli aisle balance kar deti hai. Circuit 1, 2, 3, 2, 1 nakli aisle par kat kar teeno aisles wala ek round deta hai.

**Kyun ye example?** Seedhi chali walk loop chhod sakti hai, par circuit use shaamil karta hai.

### Brute force

Aisles ka har order try karo aur gino ki walk kitni baar dobara shuru karni padi. m aisles par ye exponential hai.

### Optimal

Har jude hisse ke darwazon ki extra jaane wali aisles jodo. Ye sum rounds ki lower bound hai, aur 0 sum wale hisse ko bhi ek round chahiye. Ise paane ke liye usi hisse me, extra aane wale darwazon se extra jaane wale darwazon tak utni nakli aisles jodo. Ab har darwaza balance hai aur hissa juda hai, to Euler circuit maujood hai. Use stack aur har darwaze ki list ke pointer se nikaalo. Circuit ko nakli aisles par kaatne se theek rounds bachte hain, aur do nakli aisles kabhi saath nahi aati, to koi round khaali nahi.

## Code likho

Input padho, `sweepRounds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-rounds-to-sweep-one-way-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: greedy chalna aur atakne par naya round shuru karna, jisse loops alag rounds ban jaate hain.

**Nakli edges se balance karo, ek circuit chalo, phir kaato.**
