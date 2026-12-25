## Samasya

**k(L + 3) sawaalon me saare k marked serial number dhundo.**

```text
Input   Output
16 2    6 7
6 7
```

16 notes aur 2 marked me block 8 notes ka hai; pehla haan note 6 tak le jaata hai, agla note 7 tak.

## Samasya samjho

- Haan ka matlab ek ya zyada marked notes, kitne kabhi nahi.
- Ginti `k` pata hai, to sab milte hi ruk sakte ho.
- `L`, `n / k` se aata hai, yaani marked notes ke beech average gap.

> **Note:** Bahut bada probe bahut halvings maangta hai, aur bahut chhota zyadatar kuch nahi dhundta.

## Hal tak pahuncho

### Example 1: chalis me teen marked

n = 40 aur k = 3 lo, to L = 3 aur block 8 notes ka. Block 1 se 8 na kehta hai, ek sawaal. Block 9 se 16 haan: teen halving note 11 dhund leti hain. Agla block 12 se 19 hai, 17 se 24 nahi, kyunki wo mile note ke theek baad shuru hota hai.

**Kyun ye example?** Isse dikhta hai ki agla block mile note ke theek baad se shuru hota hai.

### Brute force

Har marked note ke liye bache vault me binary search karo. n = 10^9 aur k = 50000 me har ek par 30 sawaal, yaani 1.5 million, limit 850000 se upar.

### Optimal

Block size 2^L lo, sabse badi power of two jiska k guna n se zyada na ho. Aakhri mile note ke baad wala block probe karo. Na kahe to ek sawaal me chhod do. Haan kahe to andar zyada se zyada L sawaalon me halving karo, pehla marked note likho aur theek uske baad se shuru karo. Khaali blocks overlap nahi karte, to wo 2k se kam hain, aur har mila note zyada se zyada L + 1 leta hai. Total k(L + 3) ke andar rehta hai.

## Code likho

Input padho, `findMarked` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:marked-notes-serial-scanner-run]]

Time complexity O(k log(n / k)) questions hai aur extra space O(k) hai.

Aam galti: note milne par agle block par kood jaana, jisse usi block ka doosra marked note chhoot jaata hai.

**Probe ka size is baat se chuno ki jawab kitne ghane hain.**
