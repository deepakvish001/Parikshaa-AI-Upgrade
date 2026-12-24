## Samasya

**Aisi jagah chuno jinka cost theek `B` ho aur kul joy sabse bada.**

```text
Input   Output
4 9     30
8 100
4 10
5 20
9 25
```

Jagah 2 aur 3 theek 9 kharch karti hain aur 30 points deti hain. Jagah 1 akeli sirf 8 ki hai, isliye akeli allowed nahi.

## Samasya samjho

- Har jagah ek baar chuni jaati hai ya bilkul nahi.
- Kul cost `B` ke barabar honi chahiye; kam nahi chalega.
- Koi set na bane to -1 print karo.

> **Note:** Paisa bachana mana hai, isliye "itne tak" wali table galat jawab degi.

## Hal tak pahuncho

### Example 1: costs 2, 3 aur 4, budget 7

Jagah lo (2, 6), (3, 5) aur (4, 7). Shuru me sirf amount 0 possible hai. Jagah 1 ke baad 0 aur 2. Jagah 2 ke baad 3 aur 5 bhi. Jagah 3 ke baad amount 7 = 3 + 4 ko joy 12 milta hai, aur amount 6 = 2 + 4 ko 13.

**Kyun ye example?** Amount 6 ka joy amount 7 se zyada hai, phir bhi wo jawab nahi ho sakta.

### Brute force

Jagahon ke saare sets try karo aur dekho kaunse theek `B` ke hain. 100 jagahon ke karib 10^30 sets hote hain.

### Optimal

`best[s]` theek `s` rupaye kharch hone par sabse bada joy hai. `best[0] = 0` aur baaki sab impossible se shuru karo. Cost `c` aur joy `j` wali jagah ke liye `s` ko `B` se `c` tak ulta chalao aur `best[s]` aur `best[s - c] + j` me se bada rakho. Impossible value me `j` jodne par bhi wo negative rehti hai, isliye kabhi asli jawab nahi banti.

## Code likho

Input padho, `bestJoy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:spend-full-trip-budget-run]]

Time complexity O(n · B) hai aur extra space O(B) hai.

Aam galti: shuru me poori table 0 se bharna. Isse bacha hua paisa chupchaap allow ho jaata hai.

**Theek poora bharna ho to shuru me sirf amount 0 possible hota hai.**
