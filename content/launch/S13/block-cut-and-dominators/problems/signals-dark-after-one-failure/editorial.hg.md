## Samasya

**Har signal ke liye gino ki sirf uske kharab hone par kitne doosre signals ki saari power chali jaati hai.**

```text
Input   Output
6       5 0 0 1 0 0
0 0
1 1
1 1
2 3
4 4
3 5
```

Signal 1 sabko feed karta hai, to 5 doosre andhere me jaate hain. Signal 4 apne saath sirf signal 5 ko le jaata hai. Jawab `5 0 0 1 0 0` hain.

## Samasya samjho

- Stretch `l r` ka matlab beech ke saare points se cables hain, sirf do siron se nahi.
- Signal ke liye power wala ek point kaafi hai.
- Kharab signal khud nahi gina jaata.

> **Note:** Har stretch apne signal se pehle aata hai, to signals ko kram se le sakte hain.

## Hal tak pahuncho

### Example 1: aakhri signal tak do raste

Stretches `0 0`, `1 1`, `1 1` aur `2 3` lo. Signals 2 aur 3 ka parent 1 hai. Signal 4, 2 ya 3 ke bina bhi jalta hai, par 1 ke bina nahi, to uska parent bhi 1 hai. Jawab 3, 0, 0, 0 hain.

**Kyun ye example?** Signal 4 ka parent uske feeders me se koi nahi. Wo point hai jahan unke raste pehli baar milte hain.

### Brute force

Har signal kharab karo aur baad ke saare check karo. 70000 signals par ye karib 2 billion stretch checks hain, aur ek stretch me hazaaron points ho sakte hain.

### Optimal

Har signal ko uske stretch ke lowest common ancestor ke neeche lagao. Stretch ke andar ke pairs `(j - 1, j)` ke ancestors lo. Unme sabse kam gehra wala poore stretch ka ancestor hai. Aakhir se badhne wali sparse table ise turant deti hai. Phir signal x apne subtree ko andhere me daalta hai.

## Code likho

Input padho, `darkSignals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:signals-dark-after-one-failure-run]]

Time complexity O(n log n) hai aur extra space O(n log n) hai.

Aam galti: sirf sire `l` aur `r` lena. Beech ke point ka power room tak apna rasta ho sakta hai.

**Range ka common ancestor, padosiyon par ek range minimum hai.**
