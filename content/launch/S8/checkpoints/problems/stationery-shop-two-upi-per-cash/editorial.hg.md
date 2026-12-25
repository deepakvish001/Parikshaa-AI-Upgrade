## Samasya

**Sabse lamba bills ka stretch batao jisme UPI bills cash bills se theek do gune hon, aur wo kahan se shuru hota hai.**

```text
Input    Output
CCUUCU   3 2
```

Log `CCUUCU` hai. Bills 2 se 4 me ek `C` aur do `U` hain. Isse lamba koi stretch ye balance nahi rakhta, aur length 3 ka koi sahi stretch isse pehle shuru nahi hota.

## Samasya samjho

- Har letter ek bill hai, aur stretch matlab paas paas ke lagataar bills.
- Shart `U = 2 × C` stretch ke andar lagti hai, poore log par nahi.
- Jawab me pehle length, phir start, ya `0 0`.

> **Note:** Sahi stretch ki length hamesha 3 ka multiple hoti hai, lekin sirf length dekhna kaafi nahi, kyunki letters ke kram se ginti badalti hai.

## Hal tak pahuncho

### Example 1: UPI bills ke saath ek cash bill

`UUC` lo. Running total 1, 2, 0 jaata hai. Pehle bill se pehle total 0 tha, isliye teeno bills length 3 ka sahi stretch banate hain jo 1 se shuru hota hai.

**Kyun ye example?** Isse dikhta hai ki pehle bill se pehle wala total yaad rakhna zaroori hai.

### Brute force

Har start aur har end try karo aur dono letters gino. 100000 bills par ye karib 5 billion pairs hain, jo bahut slow hai.

### Optimal

`U` ko +1 aur `C` ko -2 do. Stretch tabhi sahi hai jab uski values ka jod zero ho, yaani running total uske pehle aur baad me barabar ho. Ek baar chalo. Har total ki pehli position rakho. Total dobara aaye to pehli position tak ki doori ek candidate hai. Best tabhi badlo jab candidate strictly lamba ho, tab sabse pehla start jeetta hai.

## Code likho

Input padho, `fairStretch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stationery-shop-two-upi-per-ca-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: cash ke liye -1 lena. Tab barabar ginti milti hai, jo alag sawaal hai.

**Ratio ko weights me badlo, to sawaal zero-jod wala stretch ban jaata hai.**
