## Samasya

**Wo cable dhoondho jo sabse zyada cables cross karta hai, aur use hatane ke baad bache crossing pairs.**

```text
Input   Output
4       1 2 1
1 5
3 8
4 9
5 7
```

Cables (1,5), (3,8) aur (4,9) aapas me do-do cross karte hain, to pehle teeno 2 cables cross karte hain. Barabari me cable 1 jeetta hai, aur sirf cables 2 aur 3 ka pair bachta hai.

## Samasya samjho

- Crossing matlab sadak par siron ka baari-baari aana.
- Pole share karna crossing nahi, aur andar hona bhi crossing nahi.
- Total me har crossing pair ek baar ginta hai, par uske dono cables me ek-ek baar.

> **Note:** Har cable ki apni ginti chahiye, to sirf total ginna kaafi nahi.

## Hal tak pahuncho

### Example 1: teen cables

(2,6), (4,9) aur (7,8) lo. Pehle do cross karte hain kyunki 2 < 4 < 6 < 9. Teesra doosre ke andar hai aur pehle ke khatam hone ke baad shuru hota hai. To ek hi crossing pair hai.

**Kyun ye example?** Ek chhote case me crossing, andar hona aur alag hona teeno dikhte hain.

### Brute force

Har pair ko inequalities se check karo. 50000 cables me karib 1.25 billion pairs hote hain.

### Optimal

Cable `(a, b)` ke liye `a < c < b` aur `d > b` wale cables `(c, d)` gino. Cables ko `b` ke bade se chhote kram me lo, aur group query hone ke baad left end `c` Fenwick tree me rakho. Tab query `a` aur `b` ke strictly beech rakhe ends ki ginti hai. Doosra type, `c < a < d < b`, sadak ulti karne par yahi ban jata hai, to wahi sweep dobara chalao. Dono jodo, maximum chuno, aur aadhe sum se ghatao.

## Code likho

Input padho, `worstCable` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:overhead-cable-worst-crossing-run]]

Time complexity O((n + L) log L), L is the largest pole number hai aur extra space O(n + L) hai.

Aam galti: same right end wale doosron ko query karne se pehle cable store kar dena. Tab wo cross karte dikhte hain.

**Ek taraf sweep se gino, doosri taraf mirror karke.**
