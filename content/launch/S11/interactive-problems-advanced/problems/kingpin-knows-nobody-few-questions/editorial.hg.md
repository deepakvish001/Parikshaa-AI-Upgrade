## Samasya

**Question limit ke andar wo member dhundo jise sab jaante hain aur jo kisi ko nahi jaanta.**

```text
Input   Output
4 4     3
1 3
2 3
4 3
1 2
```

Member 1, 2 aur 4, member 3 ko jaante hain aur member 3 unme se kisi ko nahi jaanta, to jawab 3 hai.

## Samasya samjho

- `ask(a, b)` ek taraf ka hai: wo batata hai ki `a`, `b` ko jaanta hai ya nahi.
- Zyada se zyada ek kingpin ho sakta hai, kyunki do kingpin ko ek dusre ko jaanna bhi padta aur nahi bhi.
- Limit `3 * (n - 1)` se chhoti hai, to saare check dobara poochhna allowed nahi.

> **Note:** Galat naam dena utna hi bura hai jitna naam chhodna, isliye aakhri check zaroori hai.

## Hal tak pahuncho

### Example 1: ek cup me aath members

8 members me 4 sawaal se 4 bachte hain, phir 2 se 2, phir 1 se winner. Winner ne 3 matches khele. Check me 14 jawab chahiye, 3 pehle se pata hain, to sirf 11 aur poochhne hain. Total 7 + 11 = 18.

**Kyun ye example?** 8 se saaf dikhta hai ki winner har round me ek match khelta hai.

### Brute force

Har ordered pair poochho aur wo member dhundo jiske outgoing jawab zero aur incoming n - 1 hain. Ye n(n - 1) sawaal hain, 50000 members par billions.

### Optimal

Agar `a`, `b` ko jaanta hai, to `a` kingpin nahi; warna `b` nahi. Isliye n - 1 sawaal se ek survivor bachta hai. Members ko queue me rakho: aage se do nikalo aur bachne wale ko peeche daalo. Ye balanced cup hai, to survivor ne kam se kam floor(log2 n) matches khele. Phir survivor ko sabse check karo, aur har match jo ek direction bata chuka hai use chhodo.

## Code likho

Input padho, `findKingpin` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kingpin-knows-nobody-few-quest-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ek hi running candidate rakhna. Wo kai baar badal sakta hai aur aakhri candidate ne sirf ek match khela ho sakta hai, to ek hi jawab bachta hai.

**Eliminations ka order aisa rakho ki winner tumhare baad ke kai sawaalon ka jawab pehle hi de chuka ho.**
