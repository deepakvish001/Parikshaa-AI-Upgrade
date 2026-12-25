## Samasya

**Sacks ki line ko `k` padosi ek baar me daal kar ek sack banane ka sabse kam kharcha batao.**

```text
Input   Output
3 2     12
4 1 3
```

`k = 2` ke saath line `4 1 3` sabse sasti tab hai jab pehle 1 aur 3 daalo: 4 + 8 = 12.

## Samasya samjho

- Ek move ke `k` sacks saath-saath khade hone chahiye.
- Move ka kharcha un `k` sacks ke total kilo hain.
- Ek sack tak na pahunch sako to `-1` print karo.

> **Note:** Har move sacks ki ginti `k - 1` kam karta hai, isliye ek sack tabhi ho sakta hai jab `(n - 1) % (k - 1) == 0` ho.

## Hal tak pahuncho

### Example 1: dono sire bhari

`5 1 1 5` lo, `k = 2`. 1 aur 1 daalo (kharcha 2), phir 5 aur 2 (kharcha 7), phir 7 aur 5 (kharcha 12). Total 21 hai. Dono siron par 5 aur 1 daalte to 6 + 6 + 12 = 24 lagta.

**Kyun ye example?** Sabse achha plan halke beech wale ko pehle jodta hai aur har bhari sack ko rukne deta hai.

### Brute force

Har `k` padosiyon ke group ko agla move maan kar baar-baar try karo. 200 sacks aur `k = 2` par 199 factorial orders hote hain.

### Optimal

Har aakhri sack line ka ek stretch hai. `dp[i][j]` ko stretch `i..j` ko jitna ho sake utna chhota karne ka sabse kam kharcha maano. Ise aise kaato ki left hissa ek sack bane, yani uski length `1`, `k`, `2k - 1`, aise ho, aur baaki alag. Dono ka `dp` jodo. Poora stretch ek sack ban sakta ho to uske kilo bhi jodo, running totals se.

## Code likho

Input padho, `leastCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-merging-k-piles-run]]

Time complexity O(n^3 / k) hai aur extra space O(n^2) hai.

Aam galti: sabse sasta group pehle lena. Chhote examples pass ho jaate hain, par bahut se cases haar jaata hai.

**Wahin kaato jahan left hissa ek pile ban sake, aur sum tabhi do jab pieces sach me judte hain.**
