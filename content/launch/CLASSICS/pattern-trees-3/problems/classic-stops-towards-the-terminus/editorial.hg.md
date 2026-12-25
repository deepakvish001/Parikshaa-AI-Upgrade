## Samasya

**Har query ke liye terminus ki taraf theek `k` stops ke baad wala station batao, ya `-1`.**

```text
Input         Output
6 4           1
3 1 0 2 1 5   3
4 2           -1
6 3           5
2 3
5 0
```

Station 3 terminus hai. 4 se train 2 aur phir 1 par jaati hai. 6 se 5, 1 aur 3 par. 2 se sirf do stops hain, to `2 3` ka jawab `-1` hai. Zero stops me train 5 par rehti hai.

## Samasya samjho

- `up[i]` station `i` se ek stop hai, aur `0` terminus ko batata hai.
- Station number se pata nahi chalta ki kaun terminus ke zyada paas hai.
- `k` stations ki ginti se bahut bada ho sakta hai.

> **Note:** Kisi line me `n` ya usse zyada stops nahi ho sakte, to aise har `k` ka jawab turant `-1` hai.

## Hal tak pahuncho

### Example 1: paanch stations ki ek line

Line 1, 2, 3, 4, 5 lo jiska terminus 5 hai. 1 se teen stops matlab 1 ka ek jump (2 tak) aur 2 ka ek jump (4 tak). Paanch stops n ke barabar hai, to jawab -1 hai.

**Kyun ye example?** Isme dono baatein dikhti hain: jumps jo milkar k banate hain, aur bade k ka turant jawab.

### Brute force

Har query me k baar next station par jao. 50000 stations ki line aur 50000 queries me ye ek arab se zyada steps hain.

### Optimal

"Terminus ke paar" ke liye station `0` rakho; uska next station bhi `0` hai. Table ki row 0 `up` hai. Row `j`, row `j-1` ko do baar lagati hai, to wo `2^j` stops door ka station deti hai. Agli row se pehle poori row bharo, kyunki station numbers ka koi order nahi. `k < n` wali query me `k` ke har set bit `j` ke liye row `j` ka jump lo.

## Code likho

Input padho, `kthStop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-stops-towards-the-term-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: terminus ko khud par point karna. Tab line se bahar gayi train terminus par khadi lagti hai, aur `-1` kabhi print nahi hota.

**1, 2, 4, 8 stops ke jumps ek baar taiyaar karo, phir koi bhi doori kuch hi jumps hai.**
