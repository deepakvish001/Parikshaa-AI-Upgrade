## Samasya

**Wahi sikke float32 mein teen tareekon se jodo: ek ke baad ek, khoye hisse ke dabbe ke saath, aur aadha aadha karke.**

```text
Input            Output
1                16777216 16777220 16777218
4
16777216 1 1 1
```

Seedha total 16777216 par hi rehta hai, dabba 16777220 tak pahunchta hai, aur halves 16777218 dete hain; sach total 16777219 hai.

## Samasya samjho

- Har step float32 par round hota hai, isliye steps ka kram jawab badal deta hai.
- Pehle half mein `n // 2` sikke hain, yaani 5 sikkon ke halves 2 aur 3 ke hain.
- 9 digits kisi bhi do float32 numbers ko alag dikhane ke liye kaafi hain.

> **Note:** `np.sum` inhi ideas ka mix hai: wo blocks jodta hai aur phir unhe pairs mein milata hai. Isliye wo aksar seedhe loop se behtar hota hai, speed mein bhi aur digits mein bhi.

## Hal tak pahuncho

### Example 1: 3 digits wala dabba

Maano hum sirf 3 digits rakhte hain. Total 100 hai aur 0.4 ke do sikke aate hain. Seedha: 100.4, 100 ban kar store hota hai, dono baar. Dabbe ke saath: sikke 1 ke baad dabbe mein -0.4 hai. Sikka 2, 0.4 + 0.4 = 0.8 ban jaata hai, aur 100.8, 101 ban kar store hota hai. Sach total 100.8 hai.

**Kyun ye example?** 3 digits ke saath tum khoye hisse ko haath se dekh sakte ho aur use wapas aate bhi.

### Brute force

Python floats mein float32 se zyada digits hain, isliye har result ko 4 bytes mein pack karke round karo. Ye sahi hai par dheema.

### Optimal

`np.cumsum` pehle se aakhri tak chalta hai, isliye uski aakhri value seedha total hai. Dabba pichhle step par tika hai, isliye loop chahiye; float32 mein rehne ke liye `np.float32(0)` se shuru karo. Halves ek function hai jo khud ko bulata hai, sirf lagbhag 16 levels gehra.

## Code likho

Input padho, `three_totals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Kisi ek number ko float64 ban jaane dena. Shuru mein ek `np.float64(0)` baad ke har step ko float64 bana deta hai.

**Jab digits kam hon, jodne ka kram bhi jawab ka hissa hai.**
