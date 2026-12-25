## Samasya

**Pots ko do van me aise baanto ki ginti me zyada se zyada 1 ka farak ho aur weights ka antar sabse kam ho.**

```text
Input      Output
4          6
10 1 2 3
```

Pots 10, 1, 2 aur 3 kg ke hain. Har van me do jaate hain. 10 wale pair 11, 12 ya 13 ke hote hain, samne 5, 4 ya 3, to best antar 6 hai.

## Samasya samjho

- Saare pots load karne hain.
- `n` odd ho to ek van me theek ek pot zyada hota hai.
- Sirf antar print karna hai.

> **Note:** Ek van me hamesha `n / 2` (neeche round) pots hote hain. To sirf us size ke groups ke totals chahiye.

## Hal tak pahuncho

### Example 1: aisa case jahan ginti wala niyam matter karta hai

Pots 7, 6, 2 aur 1 lo, total 16. Do pots wale groups 13, 9, 8, 8, 7 aur 3 ke hain. 8 ke sabse paas khud 8 hai, 7 + 1 ya 6 + 2 se, to antar 0. Pots 20, 2, 2 aur 2 me do pots ke totals sirf 22 aur 4 hain, antar 18, jabki niyam na ho to 20 banaam 6 zyada kareeb hota.

**Kyun ye example?** Isse dikhta hai ki aam kareeb split niyam ki wajah se mana ho sakta hai.

### Brute force

`n / 2` pots ka har group try karo. 100 pots par karib 10^29 groups hote hain.

### Optimal

Har total ke liye sirf haan ya na, ye bhool jata hai ki kitne pots lage. Isliye 0 se `n / 2` tak har ginti `k` ke liye totals ka ek set rakho. Ginti 0 me total 0 se shuru karo. `x` kg ka pot aaye to set `k - 1` ka har total plus `x` set `k` me jata hai. `k` ko bade se chhote chalao, taaki pot ek hi baar lage. Aakhir me set `n / 2` dekho aur sabse chhota `|S - 2s|` wala total `s` lo. Set ko ek bade number ke bits me rakh sakte ho, tab pot jodna ek shift hai.

## Code likho

Input padho, `vanGap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:caterer-two-vans-equal-pots-run]]

Time complexity O(n² · S), S is the total weight (much less with bit operations) hai aur extra space O(n · S) hai.

Aam galti: pehle kareeb split nikaalna aur baad me ginti check karna.

**Jab group ka size tay ho, to ginti bhi state ka hissa ban jati hai.**
