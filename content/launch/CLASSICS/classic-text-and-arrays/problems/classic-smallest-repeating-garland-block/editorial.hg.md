## Samasya

**Wo sabse chhota block batao jise kam se kam do baar dohraane par poori string bane.**

```text
Input       Output
abcabcabc   abc
```

Block abc teen baar likhne par abcabcabc banta hai. Length 1 aur 2 ke block fit nahi hote, isliye jawab abc hai.

## Samasya samjho

- Block kam se kam 2 baar use hona chahiye, isliye wo kabhi poori maala nahi hota.
- Block ki length maala ki length ko divide karni chahiye.
- Ek akele phool ka jawab hamesha NONE hai.

> **Note:** Block hamesha maala ka shuruaati hissa hota hai, isliye bas uski length dhoondhni hai.

## Hal tak pahuncho

### Example 1: aisa border jo divide nahi hota

abababa lo, 7 letters. Sabse lamba proper shuruaati hissa jo ant bhi hai wo ababa hai, length 5, to sabse chhota shift 2 hai. Par 7, 2 se divide nahi hota, isliye jawab NONE hai.

**Kyun ye example?** Shift bilkul sahi lagta hai jab tak length check na karo. Is problem me yahi sabse aam galti hai.

### Brute force

n ko divide karne wali har length aazmao, pehle letters utni baar dohraao aur milaao. Ye chhota aur kaafi tez hai, par neeche wala idea ek hi pass me karta hai.

### Optimal

Prefix function `pi[i]` pehle `i+1` letters ke us sabse lambe proper shuruaati hisse ki length hai jo unka ant bhi ho. Jab string kisi block ka dohraav ho, to aakhri value n minus block length hoti hai. Isliye `p = n - pi[n-1]` lo. Agar `p`, `n` se chhota hai aur use divide karta hai, to pehle `p` letters block hain; warna koi block nahi. `pi` banane ke liye pichla border badhane ki koshish karo aur mismatch par chhote border par laut aao. Interviewer aage yahi jawab string ko uski doubled copy me ek search se pooch sakta hai.

## Code likho

Input padho, `smallestBlock` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-smallest-repeating-gar-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ye check kiye bina length p ka block lauta dena ki p, n ko divide karta hai.

**Sabse chhota period length minus sabse lamba border hai, aur ye tabhi maanya hai jab divide kare.**
