## Samasya

**Patients ko severity aur arrival se kaise bulayein, aur phir bhi kisi ko id se dhoondh paayein?**

```text
Input   Output
7       yes
1 8 2   yes
1 3 5   yes
1 6 5   8
5       3
2       yes
3 8 5   8
2
```

`3` aur `6` ki severity `5` hai, aur `3` pehle aaya. Patient `8` ki sabse kam hai, isliye `last` use dikhata hai. Severity `5` hone par uska purana arrival time use `6` se aage rakhta hai.

## Samasya samjho

- Order: zyada severity, phir pehle arrival.
- Severity badalne se arrival time nahi badalta.
- Wapas aane wala patient naya arrival gina jaata hai.

> **Note:** ek structure batata hai "agla kaun", doosra "ye id kahan hai". Har function dono update kare.

## Hal tak pahuncho

### Example 1: badlaav jo queue mein aage le jaaye

`A` severity `2` ke saath aata hai, phir `B` `7` ke saath. Set mein `B`, `A` hain. `A` ko `7` karne ke liye `(2, 1)` erase karo, `(7, 1)` banao aur insert karo. Uska token `1`, `2` se chhota hai, to set mein ab `A`, `B` hain.

**Kyun ye example?** nayi severity sirf map mein likhte to `A` peechhe hi reh jaata.

### Brute force

Id wala map rakho aur `call` aur `last` ke liye poora padho. `40000` intezaar wale aur `40000` sawaal par ye bahut dheema hai.

### Optimal

Har arrival ko badhta token do. `Ticket{severity, token, id}` ko `set` mein rakho jiska comparator zyada severity pehle aur phir chhota token rakhe. Token unique hai, isliye do tickets barabar nahi hote aur koi gum nahi hota. `begin()` agla patient hai, `rbegin()` aakhri. Id se ticket wala `map` batata hai kya erase karna hai.

## Code likho

Ek `Ward` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: comparator jo sirf severity dekhe. `set` do elements ko tab ek maanta hai jab koi doosre se pehle na aaye, aur doosre ko chupchaap mana kar deta hai.

**Do indexes, hamesha saath badlo.**
