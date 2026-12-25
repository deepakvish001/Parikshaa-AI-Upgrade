## Samasya

**Har arrival day ke liye sabse pehla wo selling day batao jahan price minus total kiraya sabse bada ho.**

```text
Input           Output
5               2 2 4 4 5
10 15 16 19 9
2 3 4 9
```

Din 1 ke lot ka best din 2 hai, kamai 13. Din 3 ke lot ka best din 4 hai, jahan 19 me se 2 ghata kar 17 bachta hai.

## Samasya samjho

- `price[j]` wo rakam hai jisme ek lot din `j` par bikta hai.
- `fee[d]` lot ki d-vi raat ka kiraya hai, calendar ke din `d` ka nahi.
- Lot aane wale din hi bik sakta hai, bina kiraye ke.

> **Note:** Raat ka kiraya kabhi ghatta nahi. Isi ek vaade se tez tareeka banta hai.

## Hal tak pahuncho

### Example 1: door ek ooncha bhaav

Prices 3, 4, 20 aur fees 1, 2 lo. Pehla lot 3, 3 aur 17 kamata hai, to din 3 tak rukta hai. Tab doosra lot usse pehle ka din pasand nahi kar sakta: wo 4 aur 19 kamata hai.

**Kyun ye example?** Isme purane aur naye lot ke best din ek hi disha me chalte dikhte hain.

### Brute force

Har lot ke liye har selling day try karo. 50000 dino me ye karib 1.25 billion checks hain.

### Optimal

`R(d)` ko `d` raaton ka kiraya maano. Ek purana lot `a`, ek naya lot `b`, aur selling days `x < y` lo. `x` se `y` tak rukna purane lot ko naye se kam mehenga nahi padta, kyunki uski raatein aage ki aur mehengi hain. To agar purane lot ko rukne me fayda hai, to naye ko bhi hai. Isliye sabse pehla best din kabhi peeche nahi jaata. Beech wale lot ki poori allowed range try karo. Left ke lots sirf us din tak dhoondhte hain, right ke lots sirf us din se. Split ke har level par karib `n` checks hote hain.

## Code likho

Input padho, `bestDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:godown-lot-best-selling-day-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Pehli baar value girte hi ruk jaana. Bhaav phir chadh sakta hai, to values me kai peaks hote hain.

**Badhta kiraya best selling day ko aage hi chalata hai.**
