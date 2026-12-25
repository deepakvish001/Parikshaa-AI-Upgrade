## Samasya

**Har bill ke baad tay ho chuke daam gino, ya batao ki bill reject hua.**

```text
Input    Output
2 3      0 2 -1
1 1 10
1 2 14
2 3 30
```

Pehle bill ke baad sirf do daamon ka jod pata hai. Doosre bill se daam 6 aur 4 aate hain. Teesre ko 24 aur 30 barabar chahiye, to -1.

## Samasya samjho

- Bill prime 10007 modulo me ek linear equation hai.
- Reject hua bill kuch nahi badalta.
- Known ka matlab har solution me fixed, sirf ye nahi ki koi bill use akela likhe.

> **Note:** Saara hisaab modulo 10007 hai, to divide karna inverse se multiply karna hai.

## Hal tak pahuncho

### Example 1: ek jodi jo saaf hoti hai

Bills `x + y = 7` aur phir `x + 2y = 10` lo. Pehle ke baad kuch pata nahi. Ghatane par `y = 3`, aur pehli row se y hatane par `x = 4`. Ab dono pata hain.

**Kyun ye example?** Pehli row x tabhi batati hai jab naya pivot usme se bhi hataya jaaye.

### Brute force

Har bill ke baad sab dobara solve karke har daam test karo. Lagbhag saara kaam dohraaya jaata hai.

### Optimal

Accepted bills ko reduced row echelon form me rakho: har pivot column baaki rows me zero. Naye bill ko rows se reduce karo. Koi coefficient na bache to total tay karta hai: zero matlab kuch naya nahi, warna reject. Nahi to row ko scale karo, uska pivot baaki saari rows se saaf karo aur jodo. Daam theek tab fixed hai jab uski row me sirf pivot ho, kyunki koi aur non-zero column free hokar us daam ko badal deta hai.

## Code likho

Input padho, `knownPrices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:workshop-bills-known-prices-run]]

Time complexity O(m · n^2) hai aur extra space O(n^2) hai.

Aam galti: sirf triangle shape rakhna. Tab row me baad wale pivots ke columns reh jaate hain aur ginti kam aati hai.

**Poore reduced form me fixed variable ek coefficient wali row ke roop me dikhta hai.**
