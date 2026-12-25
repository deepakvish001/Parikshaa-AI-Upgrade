## Samasya

**Aise rules kaise likhein jahan har ek parent ka answer badalta hai?**

```text
Input   Output
2 2     12 17
1 3     48 53
3 2     total 70
1 4
2 4
```

Pehli kitaab simple rule use karti hai, doosri usmein 40 jodti hai. Har bill mein 5 aur hain.

## Samasya samjho

- `bill` virtual nahi hai, par wo `fine` call karta hai jo virtual hai.
- Saari calls `LoanRule` pointer se hoti hain.

> **Note:** paper charge sirf `bill` ka kaam hai, isliye koi rule use nahi jodta.

## Hal tak pahuncho

### Example 1: do din late atlas

Rate 6 aur 2 din lo. `bill`, `fine` poochta hai, object `AtlasRule` hai to uska version chalta hai. Wo `RareRule::fine` poochta hai, jo `LoanRule::fine` se 12 leta hai aur 40 jodkar 52 banata hai. Atlas use double karke 104 karta hai. `bill` 5 jodkar 109 deta hai.

**Kyun ye example?** ek call do level upar gayi aur har level par badli hui value lekar lauti.

### Brute force

Har class mein poora formula likho: atlas ko rate, din, 40 aur zero wala case sab dobara likhna padega. Ye tab tak chalta hai jab tak library 40 ko ek jagah badle aur doosri jagah nahi.

### Optimal

Har function par `override` lagao, aur `Parent::fine(days)` se parent ke answer se shuru karo. Child use aadha karta hai, multiplication ke baad neeche round karke. Rare rule 40 tabhi jodta hai jab kitaab late ho. Atlas rule rare rule ke answer ko double karta hai, isliye zero wala case muft mein mil jaata hai. `using LoanRule::LoanRule;` constructor le leta hai, aur `protected` se `rate` children ko dikhta hai.

## Code likho

Ek `AtlasRule` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: atlas rule se dada ko call karna, jisse 40 chupchaap gayab ho jaata hai, ya multiply se pehle rate ko aadha karna.

**Pehle parent se poocho, phir sirf alag wali cheez badlo.**
