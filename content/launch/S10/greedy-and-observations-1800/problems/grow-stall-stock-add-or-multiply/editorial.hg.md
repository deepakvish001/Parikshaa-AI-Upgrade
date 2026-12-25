## Samasya

**Trips aur tyohaar orders se har target tak pahunchne ka sabse kam kharch batao.**

```text
Input     Output
2 3 2 1   4
7 6
```

Ek tyohaar order ke saath 3 trips aur order ka 1, total 4. Bina order ke 7 lagte.

## Samasya samjho

- Trip ek stall me zyada se zyada `k` crates jodti hai.
- Tyohaar order sab stalls ko guna karta hai aur ek baar paisa lagta hai.
- `k < m` hai, to order trip se bahut zyada kaam ka ho sakta hai.

> **Note:** Saare stalls ke liye orders ki ginti ek hi hai.

## Hal tak pahuncho

### Example 1: ek stall

`m = 3`, `k = 2`, `C = 2` aur target 11 lo. Bina order ke 6 trips. Ek order: remainder 2 ki 1 trip, phir 3 ki 2 trips, total 5. Do orders: 1 trip, phir 0, phir 1 trip, aur orders ke 4, total 6. To 5.

**Kyun ye example?** Isse dikhta hai ki sahi orders na sabse kam hain na sabse zyada.

### Brute force

Stalls ki har state par kharch ke saath search karo. States targets ke product jitni hain, to sirf bahut chhoti values chalti hain.

### Optimal

Orders ki ginti `J` fix karo. Baad ke `j` orders se pehle joda ek crate `m^j` ban jaata hai. To target har level ke joD guna `m` ki power ka sum hai. Kisi level par `m` ya zyada jude to `m` crates ko upar ke level ke ek crate se badlo: `k < m` hai, to neeche ek trip bachti hai aur upar zyada se zyada ek lagti hai. To `J` se neeche har level theek remainder jodta hai, aur upar wala quotient. Ulta: `ceil(remainder/k)` do, bhaag do, dohrao. Har `J` ka kharch nikaalo jab tak sab zero na hon; `J` zyada se zyada 30 hai.

## Code likho

Input padho, `cheapestStock` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:grow-stall-stock-add-or-multip-run]]

Time complexity O(n · log(max a) / log m) hai aur extra space O(n) hai.

Aam galti: hamesha jitna ho sake bhaag dena, ya har stall ke liye orders alag chunna.

**Process ko ulta karo, aur sabka saajha choice chhota ho to uski har value aazmao.**
