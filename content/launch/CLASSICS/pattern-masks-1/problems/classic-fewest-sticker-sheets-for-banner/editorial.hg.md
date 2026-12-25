## Samasya

**Target word likhne ke liye kam se kam sticker sheets nikaalo.**

```text
Input   Output
camp    2
4
cap
cup
mat
map
```

Kisi ek sheet par c, a, m aur p saath me nahi hain. `cap` teen letters bharti hai aur `map` aakhri wala, to jawab 2 hai.

## Samasya samjho

- Har sheet kind baar baar kharidi ja sakti hai.
- Ek sticker sirf ek jagah bharta hai. Word me do same letters hon to do stickers chahiye.
- Jab koi letter kisi sheet par nahi ho to jawab `-1` hai.

> **Note:** Target me zyada se zyada 15 letters hain, to kuch letters bhare hone ke zyada se zyada 32768 tareeke hain. Yahi chhota number clue hai.

## Hal tak pahuncho

### Example 1: ek hi kind ki do sheets

Word noon lo aur ek sheet kind `on`. Pehli sheet n aur ek o bharti hai. Khaali jagah bachti hai doosra o aur doosra n. Usi kind ki doosri sheet dono bhar deti hai, to jawab 2 hai.

**Kyun ye example?** Same kind do baar chahiye aur har letter do baar aata hai, to dono niyam ek saath dikhte hain.

### Brute force

Pehle 1 sheet ka har group, phir 2 sheets ka, aise aage try karo aur letters check karo. 30 kinds aur 15 sheets me arabon groups ban jaate hain.

### Optimal

Mask ka bit `i` batata hai ki jagah `i` bhar chuki hai. `best[0]` 0 hai. Masks ko badhte order me lo. Har mask me pehli khaali jagah dhundho. Use koi sheet to bharegi hi, isliye sirf us letter wali sheets try karo. Khaali jagahon par chalo aur sheet ka har sticker ek hi baar use karo. Isse ek bada mask banta hai, jise `best[mask] + 1` mil sakta hai. Poore mask me jawab hai.

## Code likho

Input padho, `minSheets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-fewest-sticker-sheets-run]]

Time complexity O(2^m · n · (m + 26)), m is the length of target hai aur extra space O(2^m) hai.

Aam galti: wo sheet kharidna jo abhi sabse zyada letters bharti hai. Baad me do aise letters bach sakte hain jo kisi ek sheet par saath nahi.

**Jab cover karne wali cheez chhoti ho, to mask se yaad rakho ki kya cover ho chuka hai.**
