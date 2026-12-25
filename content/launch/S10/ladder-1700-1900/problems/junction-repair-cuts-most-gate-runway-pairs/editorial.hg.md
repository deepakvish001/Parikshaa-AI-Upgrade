## Samasya

**Wo junction dhoondo jise band karne par sabse zyada gate aur runway ki jodiyan chali jaati hain.**

```text
Input       Output
5 4         3 2
1 0 0 0 1
0 1 0 1 0
1 2
2 3
3 4
4 5
```

Line par junction 2 band karne se sirf gate 5 aur runway 4 ki jodi bachti hai, to 4 me se 3 paths gaye.

## Samasya samjho

- Pehle aur baad me sirf ek connected hisse ke andar ki jodiyan ginti hain.
- Band junction ka apna gate aur runway bhi jaata hai.
- Band karne ke baad tukde kuch child subtrees aur hisse ka baaki hain.

> **Note:** Har closure sirf ek connected hisse ko chhuta hai, to baaki hisse cancel ho jaate hain.

## Hal tak pahuncho

### Example 1: ek tail wala triangle

Junctions 1, 2, 3 triangle banate hain aur 4, 3 se latka hai. Gates 1 aur 4 par, runway 2 par. 2 paths hain. 3 band karne se gate 1 runway 2 ke saath bachta hai aur gate 4 akela, to 1 path gaya. 2 band karne se runway hi gayab, to dono gaye.

**Kyun ye example?** Isse dikhta hai ki airport todne wala junction hamesha sabse bura nahi hota.

### Brute force

Har junction band karke dobara search karo. 50000 junctions par billions of steps.

### Optimal

Har hisse me depth-first search chalao aur har subtree ka sabse kam entry time jahan tak wo pahunch sake, aur uske gate aur runway counts rakho. Junction `v` ke liye jis child `u` ka `low[u] ≥ disc[v]` hai wo alag tukda hai. Baaki sab, `v` ko chhodkar, ek aur tukda. Bache paths har tukde ke gates guna runways ka sum hain, aur loss hisse ke total se ye ghata kar. 64-bit numbers use karo.

## Code likho

Input padho, `worstJunction` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:junction-repair-cuts-most-gate-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: har child ko kata hua maanna, jabki back taxiway use jude rakhti hai.

**Vertex tree ko theek un children par todta hai jo usse upar nahi chadh sakte.**
