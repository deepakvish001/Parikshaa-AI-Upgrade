## Samasya

**`p/q` ko base `b` me point ke baad theek `k` digits ke saath likho.**

```text
Input       Output
11 16 2 4   0.1011
```

`11/16` ka poora hissa 0 hai. Remainder 11 hai. Double karne par 22, to digit 1 aur 6 bacha. Phir 12 se digit 0, 24 se digit 1 aur 8 bacha, aur 16 se digit 1. Text `0.1011` hai.

## Samasya samjho

- `p/q` doori hai, aur `b` board ka base hai.
- `k` point ke baad jagahon ki ginti hai. Sab bharni hain.
- `k`-ve ke baad ke digits phenk diye jaate hain, bina rounding ke.

> **Note:** `k` 100000 ho sakta hai, jo kisi bhi floating-point number ke digits se bahut zyada hai.

## Hal tak pahuncho

### Example 1: base 3 me ek bata paanch

`p = 1`, `q = 5`, `b = 3`, `k = 4` lo. Poora hissa 0 hai aur `r = 1`. Phir 3 se digit 0. 9 se digit 1 aur 4 bacha. 12 se digit 2 aur 2 bacha. 6 se digit 1 aur 1 bacha. Text `0.0121` hai.

**Kyun ye example?** Remainder wapas 1 ho jaata hai, to dikhta hai ki block `0121` phir se shuru hoga.

### Brute force

Har jagah i ke liye `p` guna `b` ki power `i` nikaalo, `q` se bhaag do, aur `b` se remainder lo. Numbers hazaaron digits tak badh jaate hain, to bade `k` par ye slow hai.

### Optimal

Poora hissa `p // q` base `b` me hamesha ki tarah likho. Bachta hai `r / q`, jo 1 se chhota hai. Use `b` se guna karo: result ka poora hissa agla digit hai, kyunki har digit ek jagah left khisakta hai. To `r = r * b`, digit `r // q` hai, aur `r = r % q` wo hai jo abhi likhna baaki hai. Har jagah par ek guna aur ek bhaag lagta hai, to `k` jagahon ke `k` steps. Sirf poore numbers use hote hain, aur `r * b` ko 64 bits chahiye.

## Code likho

Input padho, `boardText` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-distance-board-fraction-run]]

Time complexity O(k) hai aur extra space O(k) hai.

Aam galti: fraction ke liye floating-point number use karna. Pehle digits sahi dikhte hain aur baad wale bekaar hote hain.

**Long division har base me chalta hai: remainder ko base se guna karo.**
