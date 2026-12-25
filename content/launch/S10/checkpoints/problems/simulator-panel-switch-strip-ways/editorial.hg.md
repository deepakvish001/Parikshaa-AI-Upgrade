## Samasya

**Gino ki strip switches ke kitne sets target pattern banate hain.**

```text
Input   Output
3 5     4
110
1 2
1 1
2 2
3 3
2 3
```

Paanch switches chaar points aur paanch edges ka ek group banate hain, to 2^(5 - 4 + 1) = 4 sets hain.

## Samasya samjho

- Switch ko do baar flip karna kuch nahi karta, isliye sirf switches ka set matter karta hai.
- Strips repeat ho sakti hain, aur repeat wali strips alag switches hain.
- All-off target ke liye khaali set bhi sahi jawab hai.

> **Note:** Switch bahut saare lamps badalta hai par padosi differences sirf do. Yahi poori trick hai.

## Hal tak pahuncho

### Example 1: do chhoti strips se bani ek badi strip

2 lamps, target `11`, aur switches (1,1), (2,2), (1,2) lo. Dono taraf padding se 0 1 1 0, to points 0 aur 2 ko odd switches chahiye aur point 1 ko even. Switches points 0-1, 1-2 aur 0-2 jodte hain. Ek hi group me do odd points hain, to mumkin hai, aur 2^(3 - 3 + 1) = 2 sets hain: akela lamba switch, ya dono chhote.

**Kyun ye example?** Isme ek spare switch dikhta hai, jo jawabon ko double karta hai.

### Brute force

Saare 2^m sets try karke lamps flip karo. 60000 switches par ye namumkin hai; Gaussian elimination bhi bahut slow hai.

### Optimal

Lamp 1 se pehle aur lamp n ke baad ek off lamp jodo, aur n + 1 jagahon ko dekho jahan padosi milte hain. Jagah odd hai agar uske dono lamps alag hain. Switch (l, r) theek jagah l - 1 aur r badalta hai, to wo ek edge hai. Edges ka aisa set chahiye jiski degrees ki parity sahi ho. Jis group me odd jagahein odd sankhya me hain, wo namumkin hai. Warna baaki edges ko kaise bhi chuno, spanning tree ki edges tay ho jaati hain, to count 2 ki power m - (n + 1 - groups) hai. Disjoint set groups aur unki parity nikalta hai.

## Code likho

Input padho, `countChoices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:simulator-panel-switch-strip-w-run]]

Time complexity O((n + m) log n) hai aur extra space O(n) hai.

Aam galti: kisi group ki odd parity par 0 print karna bhool jaana, ya power me m - n lagana.

**Differences lene par strip flips edges ban jaate hain.**
