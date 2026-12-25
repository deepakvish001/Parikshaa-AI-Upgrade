## Samasya

**Log ke wo blocks gino jo ek common number jodne ke baad, kisi bhi order me, roster ke barabar hon.**

```text
Input           Output
3 7             3 1
4 4 6
7 9 7 7 5 3 3
```

Start 1 aur 2 roster plus 3 dete hain, aur start 5 roster minus 1. Baaki do blocks kisi `d` ke liye match nahi karte.

## Samasya samjho

- Block ke andar order matter nahi karta, par har value kitni baar hai ye karta hai.
- Poore block ke liye ek hi `d` hai, aur wo negative ho sakta hai.
- Blocks overlap ho sakte hain.

> **Note:** Barabar sum, ya squares ka barabar sum bhi, ye saabit nahi karta ki do groups same hain.

## Hal tak pahuncho

### Example 1: neeche ki taraf shift

Roster `6 8 8` aur block `3 5 5` lo. Roster ka sum 22 hai aur block ka 13. Fark -9 hai, to `d = -3`. Roster me -3 jodne par `3 5 5` milta hai, jo match hai. Block `4 4 5` ka sum wahi hai par wo match nahi.

**Kyun ye example?** Sum sirf `d` tay karta hai; akele wo match ka faisla nahi kar sakta.

### Brute force

Har block sort karke sorted roster se milao. Karib 30000 blocks aur 30000 entries par ye 10^10 se zyada steps hain.

### Optimal

Block match kare to uska sum roster sum plus `m·d` hai, isliye `d` pata hai aur poora number hona chahiye. Random `z` aur ek bada prime lo, aur har multiset ko values par `z^v` ka sum fingerprint do. Roster plus `d` ka fingerprint roster ke fingerprint guna `z^d` hai. `d` negative ho to block wali side ko `z^-d` se guna karo. Block ka fingerprint aur sum ek entry andar aur ek bahar karke badalte hain. Do alag multisets ka random `z` par barabar aana bahut mushkil hai; do `z` lene se ye na ke barabar ho jaata hai.

## Code likho

Input padho, `hiddenRoster` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:serial-numbers-shifted-as-one-run]]

Time complexity O(n + V), V is the largest value hai aur extra space O(n + V) hai.

Aam galti: Sirf sum, squares ka sum, ya sabse chhoti aur badi value milana, jinhe doosri multisets bhi copy kar sakti hain.

**Random fingerprint multisets ko ek step me milata hai, aur shift ek multiplication ban jaata hai.**
