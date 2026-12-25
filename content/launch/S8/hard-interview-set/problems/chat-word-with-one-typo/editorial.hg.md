## Samasya

**Wo starts gino jahan text ka tukda word se zyada se zyada ek jagah alag ho.**

```text
Input       Output
abcabdxbd   3 1
abd
```

`abc` `abd` se sirf aakhri letter me alag hai, `abd` exact hai aur `xbd` sirf pehle letter me alag hai. Baaki saare starts do ya teen jagah alag hain.

## Samasya samjho

- Tukde ki length theek word jitni hai; kuch joda ya hataya nahi jaata.
- Zero fark bhi fit hai.
- Word text se lamba ho to koi start hi nahi hai.

> **Note:** Kuch fit na ho to jawab `0 -1` hai.

## Hal tak pahuncho

### Example 1: beech me ek galat letter

Text `mangoes`, word `manfo`. Start 1 par tukda `mango` hai. Aage se `man` match karta hai, 3 letters. Peeche se `o` match karta hai, 1 letter. 3 + 1 = 4 = 5 - 1, to fit hai.

**Kyun ye example?** Isse dikhta hai ki do sahi hisse ek galat letter ko gherte hain.

### Brute force

Har start par word compare karo. Ek hi letter wale text par ye karib 10^10 steps hain.

### Optimal

Agar tukde me zyada se zyada ek letter galat hai, to aage se match hone wala hissa aur peeche se match hone wala hissa milkar ek ko chhodkar saare letters dhak lete hain. Isliye start tabhi fit hai jab front + back ≥ m - 1. `word#text` ka Z array har position par batata hai ki word ke shuru se kitne letters match karte hain. Peeche ke liye yahi ulti strings par karo. `i` se shuru tukda `i + m - 1` par khatam hota hai, jo ulte text me position `n - m - i` hai.

## Code likho

Input padho, `nearMatches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chat-word-with-one-typo-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: `>= m` likhna, ya ulti array ko galat index par padhna. Index ko chhote example se check karo.

**Ek galti allowed ho to aage se match karo, peeche se match karo, aur beech ka gap dekho.**
