## Samasya

**Allowed moves ki table aise kaise likhein ki aur kuch ho hi na sake?**

```text
Input       Output
2 5         Lent
1 Lend      Reserved
1 Reserve   Waiting
1 Return    refused
2 Return    Lent
1 Lend      1 1 0 0 0
```

Book 1 Lent, Reserved, Waiting aur Lent hoti hai. Book 2 shelf par hai, to uska return refused hai.

## Samasya samjho

- `Reserved` ka matlab book abhi bahar hai; `Waiting` ka matlab counter par hai.
- Refused action kuch nahi badalta.

> **Note:** `act` state ko reference se leta hai, to `s` mein likhne se book badalti hai.

## Hal tak pahuncho

### Example 1: intezaar wali book

`Shelf` se shuru karo. `Reserve` use `Waiting` le jaata hai. `Return` ki wahan koi row nahi, to refused. `Lend` se `Lent`, `Reserve` se `Reserved`, `Return` se `Waiting`, aur `Report` se `Lost`.

**Kyun ye example?** ye lagbhag har row aur ek missing row ko chhoota hai.

### Brute force

Har row ke liye ek `if` likho jo state aur action dono check kare. Sahi hai, par aath lambi lines mein typo aasaan hai aur table se milana mushkil.

### Optimal

Scoped enum har state aur action ko aisa naam deta hai jo number ya doosre type se mix nahi ho sakta. `Report` chaar states mein same hai, to use pehle check karo aur sirf `Lost` par mana karo. Phir abhi ki state par `switch` karo; har case mein listed actions allow karo, nayi state likho aur `true` do. Baaki har raasta `return false` tak pahunchta hai aur `s` nahi badalta.

## Code likho

Input padho, `act` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: `break` bhoolna: control agle case mein gir jaata hai, aur book ko doosri state wala move mil jaata hai.

**Table ko ek baar `switch` mein likho, aur baaki sab ko ant mein refuse hone do.**
