## Samasya

**K letters ki wo strings gino jinka prefix function diya hua log hai.**

```text
Input       Output
5 3         12
0 0 0 1 2
```

Positions 4 aur 5, positions 1 aur 2 ko copy karti hain. Position 1 par 3 choices, positions 2 aur 3 par 2-2, kul 12.

## Samasya samjho

- `p[i]` headline ki sabse lambi proper shuruaat hai jo position `i` par khatam bhi hoti hai.
- Kuch logs namumkin hote hain aur tab jawab 0 hai.
- Sirf ginti chahiye, modulo 1000000007.

> **Note:** Positive value letter poori tarah tay kar deti hai, to saari azaadi zeros par hai.

## Hal tak pahuncho

### Example 1: overlaps ki chain

`aaba` lo aur position 5 par p = 0 maango. Abhi overlap 1 hai. Use badhane ko doosra letter `a` chahiye. Naya overlap shuru karne ko pehla letter chahiye, wo bhi `a`. To bas ek letter mana hai, aur 3 keys ho to 2 letters bachte hain.

**Kyun ye example?** Chain ke do overlaps ek hi letter maangte hain, to overlaps ginne se zyada ghat jaata.

### Brute force

Barabar aur alag letters ka har pattern try karo aur uska log check karo. Ye bas chhote cases me chalta hai.

### Optimal

Har zero par ek naya letter dekar ek headline banao, aur uska prefix function log se milao. Phir zero par mana letters wo hain jo pichhli position ke borders ke baad aate hain. Koi border chain me naya letter tabhi jodta hai jab uske chhote border ke theek baad log 0 ho, isliye unki ginti F ek line ki recurrence maanti hai. Saare zeros par K - F multiply karo, aur pehle letter ke liye K.

## Code likho

Input padho, `countHeadlines` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:typist-overlap-log-count-headl-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: chain ki length ghatana. Alag borders ke baad aksar ek hi letter aata hai.

**Border chain me naya letter sirf wahin aata hai jahan prefix function 0 tha.**
