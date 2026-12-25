## Samasya

**Ledger ke har period ke liye wo accounts gino jo uske andar apne opening balance se upar jaate hain.**

```text
Input   Output
6 3     2
1 50    0
2 30    1
1 40
2 35
1 60
2 20
1 6
1 3
3 6
```

Poore ledger me do accounts risen hain. Entries 1 se 3 me koi nahi. Entries 3 se 6 me sirf account 1.

## Samasya samjho

- Opening balance is par depend karta hai ki period kahan se shuru hota hai.
- Rise ke liye strictly bada balance chahiye, aur wo period khatam hone se pehle aana chahiye.
- Har account zyada se zyada ek baar gina jaata hai.

> **Note:** Period se shuru mat karo. Ek entry se shuru karo aur poocho ki wo kin periods ko kholti hai.

## Hal tak pahuncho

### Example 1: ek account jo pehle girta hai phir badhta hai

Ek account lo jiske balances 8, 3, 5 hain. Entry 1 (balance 8) ke baad koi bada balance nahi, to 1 se shuru hone wale kabhi nahi gine jaate. Entry 2 (balance 3) ka agla bada balance entry 3 par hai. To `l = 2` aur `r ≥ 3` wale periods ise ginte hain. Entry 3 ke baad kuch bada nahi.

**Kyun ye example?** Isse dikhta hai ki period ke andar koi bhi rise kaafi nahi: wo opening balance se upar hona chahiye.

### Brute force

Har period scan karo aur har account ka pehla balance rakho. Ye 1.6 billion steps tak jaata hai.

### Optimal

Entry `i` apne account ki opening entry tabhi hai jab `l` us account ki pichli entry ke baad ho aur `i` se aage na ho. Us opening se account risen tabhi hai jab `r` usi account ke agle strictly bade balance ki position tak pahunche, jo har account ke liye ek stack se milti hai. Ek account ki `l` ranges kabhi overlap nahi karti, to kuch do baar nahi gina jaata. Periods ko `r` se sort karo, `r` us position par pahunche to `l` ki range par 1 jodo, aur `l` ki value counting tree se padho.

## Code likho

Input padho, `risenAccounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:accounts-that-rose-in-the-peri-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: har us entry ke liye 1 jodna jiske baad koi badi entry hai, `l` ko limit kiye bina. Tab unche opening balance wala account bhi gin liya jaata hai.

**Jab koi property range ke pehle element par tiki ho, to poocho ki har element kin starts ke liye wo pehla element hai.**
