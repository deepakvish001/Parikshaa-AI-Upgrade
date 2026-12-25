## Samasya

**Aise scroll me passages copy karo jo capacity se aage shuruaat jhaad deta hai, aur passage ka weight batao.**

```text
Input     Output
4 7 8     9
3 1 4 1   10
2 1 4     8
1 2 3 4   19
2 3 6
1 1 3 0
2 1 3
1 1 8 8
2 1 8
```

Teesra kaam niyam ke dono hisse dikhata hai: copy aage jaati hai aur phir thodi kat jaati hai.

## Samasya samjho

- Copy se asli passage apni jagah rehta hai.
- Passage copy silne se pehle padha jaata hai.
- Kaat hamesha shuruaat se hoti hai.

> **Note:** Length 10^14 tak, aur total 9 · 10^14 tak jaata hai.

## Hal tak pahuncho

### Example 1: apne andar copy

2 7 5 lo aur jagah 1 se 3 ko pehle sign ke baad copy karo, room 5 ka hai. 2 2 7 5 7 5 milta hai, phir pehla sign jhadta hai: 2 7 5 7 5. Jagah 2 se 4 ka weight 7 + 5 + 7 = 19.

**Kyun ye example?** Paste ki jagah passage ke andar hai, aur capacity ek sign kaatti hai.

### Brute force

Signs list me likho aur copy karo. Scroll 10^14 signs tak ja sakta hai, jo kisi memory me nahi aata.

### Optimal

Scroll ko aise implicit treap me rakho jiske nodes kabhi nahi badalte. Split apne raaste par naye nodes deta hai aur baaki share karta hai, to ek hi root ko do baar split karna safe hai. Root ko p par kaato, do aur splits se passage lo, aur teeno ko merge karo. Phir cap se zyada hissa aage se split karke chhodo. Stored priorities nodes ke saath copy hokar balance bigaad deti hain, isliye merge left root ko uske size ke anupaat me chunta hai. Sawaal neeche jaate hue poore subtree sums jodta hai.

## Code likho

Input padho, `wrappedScroll` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:copied-passages-on-a-short-rol-run]]

Time complexity O(n + q log cap) hai aur extra space O(n + q log cap) hai.

Aam galti: node ko jagah par badalna, jisse use share karne wali har copy bhi badal jaati hai.

**Jab tukde copy hote hain to unhe share karo: persistence aur size-weighted merge.**
