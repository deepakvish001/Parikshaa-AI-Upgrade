## Samasya

**Zyada se zyada `k` printers chuno aur `m` bane gears wala pehla minute batao.**

```text
Input    Output
3 2 10   14
2 3 1
3 2 2
10 5 0
```

Minute 14 par do best printers 6 + 4 = 10 dete hain, aur ek minute pehle sirf 9.

## Samasya samjho

- Printers ek baar chune jaate hain aur phir saath chalte hain.
- Printer `i` ka cycle `c_i·t_i` minute kaam aur `r_i` minute rest hai.
- Aakhri zaroori gear ke baad ka rest matter nahi karta.

> **Note:** Best printers ka set finish time par depend karta hai, to use pehle se fix nahi kar sakte.

## Hal tak pahuncho

### Example 1: tez printer jo bahut rest karta hai

Printer A 1 minute me gear banata hai par har gear ke baad 100 minute rest karta hai. Printer B 3 minute me banata hai aur rest nahi karta. Ek socket aur 1 gear ho to A jeetta hai. 10 gears ho to B ko 30 minute lagte hain aur A ko 900 se zyada.

**Kyun ye example?** Isse dikhta hai ki sirf speed se sort karna galat hai.

### Brute force

Minute ek-ek karke try karo. Jawab lagbhag 2·10^15 ho sakta hai, to ye kabhi khatam nahi hoga.

### Optimal

Agar minute `T` tak `m` gears ho sakte hain to baad me bhi ho sakte hain, isliye `T` par binary search. Fixed `T` par cycle lambai `len` wala printer `T // len · c + min(c, T % len // t)` gears banata hai. Sabse bade numbers wale `k` printers sabse zyada dete hain, unhe jodo aur `m` se compare karo. Safe upper end wo time hai jo ek akele printer ko lagta hai. Lagbhag 51 checks kaafi hain.

## Code likho

Input padho, `earliestMinute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:few-sockets-printer-gears-run]]

Time complexity O(n log n · log(answer)) hai aur extra space O(n) hai.

Aam galti: `min(c, ...)` bhoolna, to printer thanda hone ke waqt bhi gears banata hai.

**Jab best choice jawab par depend kare, to pehle jawab guess karo, phir chuno.**
