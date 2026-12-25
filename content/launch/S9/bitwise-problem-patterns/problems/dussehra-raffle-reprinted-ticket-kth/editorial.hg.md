## Samasya

**`L` se `R` tak `v` ke liye `v ^ c` me `k`-th sabse chhota nikaalo.**

```text
Input     Output
1         2
3 9 6 3
```

Sample 1 me chhape numbers 5, 2, 3, 0, 1, 14, 15 hain, to teesra sabse chhota 2 hai.

## Samasya samjho

- `c` ke saath XOR do tickets ko kabhi barabar nahi karta.
- Range me `10^18` tak tickets ho sakte hain.
- Numbers ko 64 bits chahiye.

> **Note:** XOR kram nahi bachata, to `k`-th asli ticket jawab nahi hai.

## Hal tak pahuncho

### Example 1: aath ka block

Numbers 8 se 15 aur `c = 6` lo. Unka upar wala hissa `1` hai, aur 6 ka upar wala hissa 0 hai, to wo waisa hi rehta hai. Neeche ke teen bits 0 se 7 tak har value lete hain, aur 6 se XOR unhe bas ulta-pulta karta hai. To chhapa set phir 8 se 15 hai.

**Kyun ye example?** Isme dikhta hai ki poora block block hi rehta hai.

### Brute force

Saare chhape numbers banao aur sort karo. `10^18` tickets par ye chal hi nahi sakta.

### Optimal

Aligned block wo hai jisme `2^j` numbers hon aur shuruaat `2^j` ka multiple ho. Uske andar neeche ke `j` bits har value ek baar lete hain aur upar ke bits fixed hain. `c` se XOR neeche ke bits ko ulta-pulta karta hai aur fixed bits ko sabke liye ek jaisa badalta hai, to nateeja aligned block hai jo `(start ^ c)` ke neeche ke `j` bits saaf karke shuru hota hai. Koi bhi `[L, R]` lagbhag 120 aligned blocks me tootta hai: `L` se sabse bada block lo jo wahan shuru ho aur fit ho. Naye starts sort karo, `k` se block sizes ghatate jao, aur jis block me `k` aa jaye wahan `start + k - 1` jawab hai.

## Code likho

Input padho, `kthTickets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dussehra-raffle-reprinted-tick-run]]

Time complexity O(q · 60 log 60) hai aur extra space O(60) hai.

Aam galti: naye start ke neeche ke bits saaf karna bhool jaana.

**XOR aligned block ko aligned block par hi bhejta hai.**
