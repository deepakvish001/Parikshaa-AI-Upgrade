## Samasya

**Alag diyon ki saari jodiyon me se k sabse bade XOR values jodo.**

```text
Input     Output
4 4       22
5 1 6 2
```

Jodiyon ki values 7, 7, 4, 4, 3 aur 3 hain, aur chaar sabse badi ka jod 22 hai.

## Samasya samjho

- Ek jodi zyada se zyada ek baar, par ek diya kai jodiyon me ho sakta hai.
- 450 million tak jodiyan hain, to list nahi ban sakti.
- Total 5 guna 10^17 ke paas ja sakta hai.

> **Note:** k-th ke barabar bahut jodiyan ho sakti hain; unme se sirf utni lo jitni abhi chahiye.

## Hal tak pahuncho

### Example 1: teen diyon par do pattiyan

Codes 1, 3, 4 aur k = 2, to 4 ordered jodiyan chahiye. Bit 2 par 4 wali jodiyon ko 1 milta hai: 4 ordered jodiyan, kaafi, to T 4 se shuru. Bit 1 par sirf (3, 4) ko bhi 1 milta hai: 2 ordered jodiyan, kam, to sum 14 ke saath le lo aur 2 bachi. Bit 0 par jodi (1, 4) 5 deti hai, aakhri 2 ke liye kaafi. Dono order ka sum 14 + 10 = 24, aadha 12.

**Kyun ye example?** Isme ek bit par chamakdar jodiyon ka group poora liya jaata hai aur phir baaki theek k-th value par bharta hai.

### Brute force

Saare XOR banao aur sort karo. 30000 diyon par 450 million values hain, time aur memory dono se bahar.

### Optimal

Codes sort karo, to barabar upar ke bits wale codes ek block bante hain. Har block ke saath uska partner block rakho jo ab tak tay bits deta hai. Agle bit par dono 0 aur 1 hisse me bat-te hain, jisse 1 paane wali aur 0 paane wali jodiyan milti hain. 1 wali jodiyan zaroorat jitni ya zyada hon to k-th value me ye bit hai. Warna wo sab jawab me hain: har neeche wale bit ke liye gino ki unme se kitni wahan alag hain, ones ke prefix counts se. Har jodi dono taraf se milti hai, isliye 2k maango aur aakhir me aadha karo.

## Code likho

Input padho, `brightestPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rangoli-k-brightest-diya-pairs-run]]

Time complexity O(30² · n) hai aur extra space O(30 · n) hai.

Aam galti: k-th value ke barabar har jodi jod dena.

**Top k ka sum chahiye to k-th ko bit dar bit dhoondho aur har chhoda hua chamakdar group poora jodo.**
