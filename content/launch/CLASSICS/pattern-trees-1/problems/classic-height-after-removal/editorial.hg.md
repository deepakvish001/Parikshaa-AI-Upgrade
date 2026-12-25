## Samasya

**Har raat ke liye batao ki station x aur uske aage sab kat jaane par trains station 1 se kitni door ja sakti hain.**

```text
Input     Output
6 4       1
2 3       2
0 0       3
4 5       3
0 0
0 6
0 0
3 5 2 4
```

Sabse lamba route 1, 3, 5, 6 hai, 3 hops ka. Station 3 use sambhalta hai, to wahan band karne se 1 hop bachta hai. 5 par band karne se station 4, 2 hops par bachta hai. Station 2 aur 4 us route par nahi hain.

## Samasya samjho

- Station ki depth, station 1 se uske hops hain.
- Station ki reach, us par ya uske neeche mili sabse badi depth hai.
- Har raat poore tree se shuru hoti hai.

> **Note:** Koi raat station 1 band nahi karti, isliye kam se kam 0 hops hamesha bachte hain.

## Hal tak pahuncho

### Example 1: madad cousin se aati hai

1 ke stations 2 aur 3 lo, phir 2 ke neeche 4 aur 3 ke neeche 5, phir 4 ke neeche 6. Depth 2 par stations 4 aur 5 hain, reach 3 aur 2. 4 par band karo: jawab 2 hai, station 5 se. 2 par band karo: depth 1 par reach 3 aur 2 hain, to jawab 2.

**Kyun ye example?** Station 5 jawab bachata hai, jabki wo station 4 ka sibling nahi hai.

### Brute force

Har raat tree par dobara chalo aur station x chhod do. 80000 stations aur 20000 raaton me ye karib 1.6 billion steps hain.

### Optimal

x par kaatne se sirf x ke neeche wala hissa hatta hai. x ke alawa depth d ka har station apni poori reach rakhta hai. To jawab unme sabse badi reach hai. Har depth ki do sabse badi reach rakho, taaki unme se ek kabhi x ki na ho. Us depth par koi doosra station na ho to jawab d - 1 hai.

## Code likho

Input padho, `closedHeights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-height-after-removal-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: doosra best sirf tab badalna jab best haare. Baad me aayi chhoti reach ko bhi doosri jagah mil sakni chahiye.

**Jab ek baar me ek hi cheez hatti ho, to har group ke best do kaafi hain.**
