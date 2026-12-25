## Samasya

**Wo crop patches gino jinka har square record wala khet hai.**

```text
Input   Output
3 4     1
1100
1001
0011
1100
0001
0111
```

Upar left wale patch me 2 squares hain, dono record me. Doosre patch me 4 squares hain aur unme se ek record me nahi, to wo nahi ginta. Jawab 1 hai.

## Samasya samjho

- Patch sirf `crop` se bante hain, sides se judkar.
- Patch tabhi clean hai jab uske saare squares `record` me `1` hon.
- Bina fasal wali record zameen ka koi role nahi.

> **Note:** `record` ka khet ek tukda ho ya kai, farak nahi padta, kyunki har square alag se check hota hai.

## Hal tak pahuncho

### Example 1: record me chhed wala ek lamba patch

Ek row lo, `crop` = `1111011` aur `record` = `1101111`. Pehle patch me 4 squares hain aur uska teesra square record me nahi, to wo fail. Doosre patch me 2 record wale squares hain, to wo ginta hai. Jawab 1 hai.

**Kyun ye example?** Kharab square pehle patch ke beech me hai. Chalna uske aage bhi jaari rehna chahiye.

### Brute force

Har fasal square ko apna number do aur padosiyon ko chhota number copy karne do jab tak kuch na badle. 250000 squares ke lambe ghumavdar patch me bahut saare passes lagte hain, to ye bahut slow hai.

### Optimal

Har square theek ek patch ka hissa hai, to har patch ko ek baar chalo. Kisi anvisited fasal square se shuru karo, flag clean rakho, aur stack se padosi search karo. Agar kisi square par `record` me `0` hai, to flag hata do par search jaari rakho. Search ke baad flag ko jawab me jodo. Har square ek baar liya jaata hai, to kaam `R · C` hai.

## Code likho

Input padho, `countInside` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-crop-patches-inside-re-run]]

Time complexity O(R · C) hai aur extra space O(R · C) hai.

Aam galti: kharab square milte hi search chhod dena. Patch ka bacha hua anvisited hissa baad me naya patch lagta hai.

**Pehle poora island khatam karo, phir use parkho.**
