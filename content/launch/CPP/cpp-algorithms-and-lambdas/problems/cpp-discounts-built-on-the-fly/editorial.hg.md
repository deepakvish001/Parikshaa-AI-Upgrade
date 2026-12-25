## Samasya

**Run time par purane price functions se naye kaise banayein, kuch frozen aur kuch badalte rate ke saath chalne wale?**

```text
Input        Output
7            450
rate 10      400
frozen
live
rate 20
bill 1 500
bill 2 500
chain 1 2
```

Dono offers bante waqt rate 10 hai aur bills ke waqt 20. Frozen offer ne value 10 capture ki. Live offer ne reference capture kiya, to use 20 dikhta hai.

## Samasya samjho

- Offer banane par kuch print nahi hota; sirf `bill` par hota hai.
- Purane offers se bana naya offer unka snapshot leta hai, uses samet.
- Live rate chain ke andar gehre bhi live rehta hai.

> **Note:** chain mein order matter karta hai: pehle `i`, phir `j`.

## Hal tak pahuncho

### Example 1: copy hui limit

`flat 5` banao, phir uska `first 2`, aur 20 par ek baar bill karo: 15 dena hai aur ek use bacha. Use copy karo. Purane ka bill: 15, aur wo khatam. Copy ka bill: wo abhi bhi 15 leta hai, kyunki uska apna count hai.

**Kyun ye example?** shared counter hota to copy 20 leti.

### Brute force

Har bill se pehle offers ki poori list copy karo, copy use karo aur wapas rakho. Answers sahi aate hain, par 30000 offers aur 30000 bills matlab lagbhag 900 million copies.

### Optimal

Offer ek `std::function<long long(long long)>` hai. `flat` aur `frozen` number ko value se capture karte hain. `live` member `rate` ka reference capture karta hai; dukaan apne offers se zyada jeeti hai, isliye reference kabhi dangle nahi karta. `chain` dono offers ko nayi lambda mein copy karta hai. `first` offer ki copy aur ek counter `mutable` lambda mein rakhta hai, to offer copy karne par count bhi copy hota hai. Bill ek function call karta hai, zyada se zyada 20 parts gehra.

## Code likho

Ek `Shop` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * 20) hai aur extra space O(q * 20) hai.

Aam galti: store hone wali lambda mein local variable ko reference se capture karna: lambda chalne tak variable ja chuka hota hai.

**Yaad rakhna ho to value se, saath chalna ho to reference se, aur sirf uske saath jo kaafi der jiye.**
