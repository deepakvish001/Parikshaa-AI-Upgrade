## Samasya

**Line ko alternate banane ke liye sabse kam kitne replacement chahiye, jab aage wale player ko peeche bhejna free hai.**

```text
Input   Output
00111   1
```

Ek free move se 00111, 01110 ban jaata hai. Sirf beech wala player galat hai, to cost 1 hai.

## Samasya samjho

- Free move matlab string ka rotation.
- Replacement ek character ko palat deta hai.
- Line ke dono sire padosi nahi hain, isliye odd length me kahan se kaatte ho ye matter karta hai.

> **Note:** Free moves aur replacements kisi bhi kram me ho sakte hain. To pehle rotation chuno aur phir uske flips gino.

## Hal tak pahuncho

### Example 1: ek odd line jo perfect ban jaati hai

01001 lo. Isme padosiyon ka ek barabar pair hai. Teen players ko peeche bhejo aur 01010 padho. Ye line pehle se alternate hai, to cost 0 hai.

**Kyun ye example?** Isse dikhta hai ki odd length me rotation kharab pair ko siron par pahunchaa sakta hai, jahan wo ginti me nahi aata.

### Brute force

Saare n rotations try karo aur har baar galat jagahein gino. n 100000 ho to ye karib 10 billion steps hain.

### Optimal

Line ko do baar likho. Har rotation usme length n ki ek window hai. Sirf do alternating lines hoti hain, `0101...` aur `1010...`. Ek pattern ko doubled line ki position se tay karo aur `d` rakho, yaani alag jagahon ki ginti. Doosra pattern theek baaki `n - d` jagahon par alag hoga, to window ka cost `min(d, n - d)` hai. Window khisakne par aane wala character jodo aur jaane wala ghatao, dono me same position rule lagao.

## Code likho

Input padho, `minSwaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-net-queue-alternate-ha-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: jaane wale character ko current position ki parity se ghataana. Odd n me wo alag hoti hai.

**Rotation doubled string ki ek window hai.**
