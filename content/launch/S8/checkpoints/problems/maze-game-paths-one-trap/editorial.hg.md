## Samasya

**Start se end tak ke right aur upar wale paths gino jo zyada se zyada ek trap se guzarte hain, ek prime se modulo.**

```text
Input   Output
2 2 3   2
1 1
2 1
1 0
```

Board par 6 paths hain. `URUR` sirf (1, 1) wale trap se milta hai, aur `UURR` kisi se nahi. Baaki chaar do ya teen traps se milte hain, to jawab 2 hai.

## Samasya samjho

- Traps points hain, aur point se guzarne ka matlab us par khada hona hai.
- Ek trap maaf hai, doosra path ko khatam kar deta hai.
- Jawab 1000000007 se modulo wala remainder hai.

> **Note:** Do points ke beech ke paths ki ginti ek binomial coefficient hai: chuno ki kaunse steps right jaayenge.

## Hal tak pahuncho

### Example 1: chhote board ke beech me ek trap

2 by 2 board par (1, 1) par ek trap ho to kul 6 paths hain. Koi bhi do traps se nahi mil sakta, to 6 ke 6 gine jaate hain. Shield na hota to sirf 2 bachte.

**Kyun ye example?** Isse dikhta hai ki shield jawab ko kitna badal deta hai.

### Brute force

Har point par do numbers ke saath poora grid bharo, zero trap aur ek trap wale paths. 100000 by 100000 par ye das billion points hain, jo bahut slow hai.

### Optimal

Factorials aur unke inverse pehle bana lo, to har path count turant milta hai. Traps sort karo aur end ko aakhri point banao. Har point ke liye pehle wale un points par jod lo jo usse upar nahi: once me pehle trap wale paths aage laao, twice me doosre trap wale. Yahan pehli baar milne wale paths saare paths minus once hain. Doosri baar wale once minus twice. End point par ye dono zero trap aur ek trap wale paths hain.

## Code likho

Input padho, `safePaths` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maze-game-paths-one-trap-run]]

Time complexity O(k^2 + w + h) hai aur extra space O(k + w + h) hai.

Aam galti: once ko hi theek ek trap wale paths maan lena. Usme do ya zyada wale bhi hote hain.

**Special points kam hon to points ke beech gino aur pehli aur doosri visit alag rakho.**
