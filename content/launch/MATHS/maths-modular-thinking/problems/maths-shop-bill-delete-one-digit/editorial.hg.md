## Samasya

**Ek digit aise mitao ki `k` se remainder jitna ho sake chhota ho.**

```text
Input   Output
70415   5 2
13
```

70415 aur `k = 13` ke liye paanch results 12, 5, 8, 12 aur 8 chhodte hain. Sabse chhota 5 hai, jo position 2 mitane se milta hai.

## Samasya samjho

- `s` kisi bhi number type se bahut lamba ho sakta hai, isliye string hi rehta hai.
- Result zeros se shuru ho sakta hai; value wahi hai jo digits batate hain.
- Mitaye digit ki position 1 se ginte hain.

> **Note:** `(a · b + c) mod k` ko `a`, `b` aur `c` ke remainders se nikaal sakte hain, to bade values kabhi nahi bante.

## Hal tak pahuncho

### Example 1: teen digit ka bill

527 aur `k = 6` lo. 5 mitane par 27 bachta hai, remainder 3. 2 mitane par 57, remainder 3. 7 mitane par 52, remainder 4. Jawab 3, position 1.

**Kyun ye example?** Do positions barabar hain, to chhoti position ka niyam zaroori hai.

### Brute force

Har chhoti string banao aur digit by digit padho. 200000 digits me karib 40 billion steps lagte hain.

### Optimal

Left se padhte hue remainder `r = (r · 10 + d) mod k` se badalta hai, kyunki `x · 10 + d` aur `r · 10 + d` ka antar `k` ka multiple hai. Position `i` mitane par `pre` remainder wala prefix aur `L` digits wala, `suf` remainder wala suffix bachta hai. Juda number `prefix · 10^L + suffix` hai, to remainder `(pre · 10^L + suf) mod k`. `suf` aur `10^L mod k` right se ek baar nikaalo, phir `pre` badhate hue har `i` try karo.

## Code likho

Input padho, `bestDelete` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-shop-bill-delete-one-dig-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: product ko 32 bits me rakhna. Dono factors 10^7 ke paas hain, to product 10^14 ke paas hota hai.

**Digit hatana matlab prefix ko suffix se jodna: prefix ko suffix ki length se shift karo.**
