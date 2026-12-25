## Samasya

**Har window apni ginti kaise rakhe jabki sab ek hi box bharein?**

```text
Input      Output
3 10       window 1
open       4 40
sell 1 4   40 0
close
```

Window fare `10` par `4` bechti hai, to `cash` `40` hai. `close_day` `40` wapas deta hai aur `0` chhodta hai.

## Samasya samjho

- `sell` ke baad pehla number us window ki apni ginti hai, station ki nahi.
- Doosra number hamesha global `cash` hai.

> **Note:** fare bikri ke usi pal padha jaata hai.

## Hal tak pahuncho

### Example 1: do bikri ke beech fare badhna

Fare `2` par ek window kholo. `sell(3)` se `mine` `3` aur `cash` `6` hota hai. Master `fare` `5` kar deta hai. `sell(-1)` se `mine` `2` aur `cash` `6 - 5 = 1` ho jaata hai. `close_day()` `1` return karke `cash` ko `0` karta hai; `mine` `2` hi rehta hai.

**Kyun ye example?** isme teen cheezein dikhti hain: window ka number, saajha box, aur taaza padha gaya fare.

### Brute force

Main program mein ginti ki list rakho aur index se update karo. Chalta hai, par yahan driver ko windows functions ke roop mein chahiye.

### Optimal

`mine` `open_window` ki ek call ka hai, aur `sell` use yaad rakhta hai. `sell` use assign karta hai, isliye `nonlocal mine` likho. `cash` module ka hai aur `sell` aur `close_day` mein assign hota hai, isliye dono `global cash` likhte hain. `fare` sirf padha jaata hai, to declaration nahi chahiye aur uski value hamesha latest hoti hai.

## Code likho

Input padho, `open_window` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: `global` ke bina `cash` assign karna; phir Python use naya local naam maanta hai.

**Assign karne se naam local ban jaata hai, jab tak `global` ya `nonlocal` na kaho.**
