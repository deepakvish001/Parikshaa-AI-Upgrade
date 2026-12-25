## Samasya

**Batao ki list ke kaun se codes letter board ke neighbour cells par spell ho sakte hain.**

```text
Input   Output
2 3     2
RAI     RAIL
NOL     OAR
3
RAIL
OAR
NIL
```

`RAIL` aur `OAR` neighbour cells par chalte hain. `NIL` fail hota hai kyunki `N` ka koi neighbour `I` nahi.

## Samasya samjho

- Ek step upar, neeche, left ya right jaata hai.
- Ek code me ek cell zyada se zyada ek baar use hota hai.
- Output list ke order me aata hai.

> **Note:** 3000 tak codes hain, to common shuruaat hi time bachati hai.

## Hal tak pahuncho

### Example 1: ek hi shuruaat wale do codes

Codes `KOT` aur `KOL` lo. Search `K` aur phir `O` ek hi baar padhti hai, aur phir us `O` ke paas `T` aur `L` dono dekhti hai.

**Kyun ye example?** Dono codes ke do letters common hain, to ek walk dono ka kaam karti hai.

### Brute force

Har code ke liye board dobara search karo. `A` se bhare board par aakhri letter me fail hone wale sainkdon codes me karodon steps lagte hain.

### Optimal

Saare codes trie me daalo. Har cell se walk shuru karo. Neighbour par tabhi jaao jab current trie node ka wo child ho. Path par rehte hue cell mark karo aur baad me wapas rakho. Node par code khatam ho to record karo aur mark hata do taaki do baar record na ho. Jin trie branches me kuch bacha nahi unhe delete karo, taaki baad ki walks unhe chhod dein.

## Code likho

Input padho, `tracedCodes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-trace-station-codes-gr-run]]

Time complexity O(total letters + R · C · 3^L) hai aur extra space O(total letters) hai.

Aam galti: code milte hi walk rok dena. Wahan se lamba code aage ja sakta hai.

**Saare words saath dhoondho: trie bahut si searches ko ek bana deta hai.**
