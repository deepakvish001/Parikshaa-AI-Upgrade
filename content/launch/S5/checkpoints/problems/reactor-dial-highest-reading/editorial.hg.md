## Samasya

**Rods ka aisa set chuno ki total heat modulo m sabse badi ho.**

```text
Input     Output
4 10      9
3 9 5 6
```

Dial par 0 se 9 tak values hain. Akeli doosri rod 9 dikhati hai, jo pehle hi sabse oonchi value hai.

## Samasya samjho

- Khaali set chalta hai aur 0 dikhata hai.
- Sirf total ka remainder matter karta hai, to har beech ke sum ko modulo `m` kar sakte ho.
- `m` aur heats dono 10^9 tak hain, to C++, Java aur C me sums ke liye 64 bits chahiye.

> **Note:** `n` itna chhota aur values itni badi hain ki saare remainders ki table nahi ban sakti, lekin rods ko baantna kaam karta hai.

## Hal tak pahuncho

### Example 1: do do rods ke do halves

`m = 100` aur rods 60, 70 aur 80, 15 lo. Pehla half 0, 60, 70, 30 banata hai. Doosra 0, 80, 15, 95. 30 ke liye 70 se chhota sabse bada saathi 15 hai, to 45. 0 ke liye saathi 95 hai, to 95. 70 ke liye 15, to 85. Jawab 95 hai.

**Kyun ye example?** Isse dikhta hai ki ek taraf ki har value ko doosri taraf apna best saathi chahiye.

### Brute force

Rods ke saare sets try karo. 36 rods ke karib 69 billion sets hain, bahut slow.

### Optimal

Rods ko zyada se zyada 18 ke do halves me baanto. Har half ke zyada se zyada 262144 remainders hain. Ek list sort karo. Doosri ki har `a` ke liye `m − a` se chhota sabse bada `b` binary search karo. `a + b` agar `m` ya zyada ho to dial `a + b − m` dikhata hai, jo `a` se kam hai, aur akela `a` to `b = 0` ke saath gina hi ja chuka hai.

## Code likho

Input padho, `bestReading` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:reactor-dial-highest-reading-run]]

Time complexity O(2^(n/2) · n) hai aur extra space O(2^(n/2)) hai.

Aam galti: sabse badi rod se greedy lena. Ek badi rod do chhoti rods ko rok sakti hai jo behtar fit hoti.

**Jab 2^n bahut bada ho par 2^(n/2) chhota, to halves alag solve karo aur search se jodo.**
