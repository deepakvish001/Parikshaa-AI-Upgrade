## Samasya

**Kamai sabse badi karne ke liye gaon chuno, har dukaan ka zyada se zyada ek dukaan wala padosi ho, aur phir sabse kam dukaanein lo.**

```text
Input     Output
4         13 3
4 5 5 4
1 2
2 3
3 4
```

Line ki kamai 4, 5, 5 aur 4 hai. Do padosi dukaanein chal sakti hain, teen ek saath nahi. To sabse accha 13 hai, 3 dukaanon se.

## Samasya samjho

- `u` aur `v` ropeway ki list hain; milkar ek tree banate hain.
- Do padosi dukaanon ka joda chalega, teen ki chain nahi.
- 0 kamane wali dukaan ki kabhi zaroorat nahi.

> **Note:** (kamai, dukaanein) ke joden ko milana `kamai · 100000 − dukaanein` milane jaisa hai, kyunki gaon 100000 se kam hain.

## Hal tak pahuncho

### Example 1: ek chhota star

Beech ka gaon 6 kamata hai aur teen leaves 4-4. Teeno leaves 3 dukaanon se 12 dete hain, kyunki wo aapas me padosi nahi. Beech aur ek leaf 10 dete hain. To jawab 12, dukaanein 3.

**Kyun ye example?** Isse dikhta hai ki sabse ameer gaon hamesha nahi liya jaata.

### Brute force

Gaon ke saare set aazmao aur har ek check karo. Ye `2^n` set hain, 30000 gaon ke liye namumkin.

### Optimal

Gaon 1 par root karo aur har gaon ke teen values nikaalo. `none`: yahan dukaan nahi, to har child apni teeno states me se sabse acchi leta hai. `alone`: yahan dukaan hai aur kisi child me nahi, to har child `none` state me hai. `paired`: yahan dukaan hai aur theek ek child me. Wo child `alone` state me hona chahiye, kyunki uska ek padosi hum hain. To `paired = alone + max(alone(c) − none(c))`. Root par teeno ka sabse accha jawab hai.

## Code likho

Input padho, `bestStalls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tea-stalls-with-one-partner-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: aise child ko chunna jiska pehle se partner hai, jisse teen ki chain ban jaati hai.

**Jab chunne par padosiyon ki limit ho, to kitne use ho chuke ye state ka hissa banao.**
