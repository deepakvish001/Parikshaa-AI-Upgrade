## Samasya

**Har x ke liye x ke neeche ki invite team ke log gino, x samet.**

```text
Input   Output
10 4    6
2       3
3       2
5       10
1
```

10 logon me, 2 ki team ki generations 2, phir 4 aur 5, phir 8 se 11 hain. Number 11 ne register nahi kiya, to sirf 8, 9 aur 10 ginte hain. Total 6 hai.

## Samasya samjho

- Person `i` ne `2i` aur `2i + 1` ko invite kiya, yaani heap wali numbering.
- n 10^15 tak hai, chain banana bahut bada kaam hai.
- Team me x khud hamesha hota hai.

> **Note:** Kisi team ki ek generation lagataar numbers se bani hoti hai, beech me gap nahi.

## Hal tak pahuncho

### Example 1: chhoti team jiski aakhri row kati hui hai

n = 13 aur x = 3 lo. Pehli generation 3 hai, yaani 1 insaan. Agli 6 se 7, to 2 aur. Uske baad 12 se 15, par sirf 12 aur 13 hain, to 2 aur. Uske aage 24 se shuru hota hai, jo 13 se bada hai. Total 5.

**Kyun ye example?** Aakhri generation adhoori bhari hai, aur limit ki zaroorat isi case me padti hai.

### Brute force

Team ko ek-ek insaan karke gino. x = 1 ke liye ye 10^15 steps hain.

### Optimal

Current generation ke sire `first` aur `last` rakho, shuru me dono x. Jab tak `first` zyada se zyada n hai, `first` se `last` aur n me se chhote tak ke numbers jodo. Agli generation `first` ke double se shuru aur `last` ke double plus 1 par khatam hoti hai. Zyada se zyada karib 50 generations hain.

## Code likho

Input padho, `teamSizes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-invite-chain-people-under-run]]

Time complexity O(q log n) hai aur extra space O(1) besides the answers hai.

Aam galti: poori generation jod dena aur bhool jaana ki n se upar ke numbers hote hi nahi.

**Complete tree me subtree kuch ranges hai, nodes ki list nahi.**
