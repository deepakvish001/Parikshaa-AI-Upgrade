## Samasya

**Har non-empty team ka `size * d * d` jodo, jahan `d` team ka spread hai.**

```text
Input     Output
4         443
4 1 6 2
```

Sorted positions 1 2 4 6 hain. End members ka har pair doori tay karta hai, aur beech wale members jud sakte hain ya nahi.

## Samasya samjho

- Teams ambulances ke sets hain, positions ke nahi.
- `d` sirf leftmost aur rightmost member tay karte hain.
- Teams `2^n` hain, to unhe likh nahi sakte.

> **Note:** Sort ke baad, pair `i < j` jiske beech `g = j - i - 1` ambulances hain, uski `2^g` teams ka kul size `T(g) = 2·2^g + g·2^(g-1)` hai.

## Hal tak pahuncho

### Example 1: teen positions

0, 1 aur 3 lo. Pair 0,1 jodta hai 2·1, pair 1,3 jodta hai 2·4, aur pair 0,3 ke beech ek ambulance hai: T 5 hai, to 5·9 = 45. Total 2 + 8 + 45 = 55.

**Kyun ye example?** Isme ek pair ke beech free member hai, jahan team size matter karta hai.

### Brute force

Saare `2^n` subsets try karo. Ye 25 ambulances ke aas paas ruk jaata hai.

### Optimal

Right end `j` ke liye pehle ke saare `i` par `T(g)·(x[j] - x[i])^2` ka sum chahiye. Kholne par `x[j]^2·A - 2·x[j]·B + C` milta hai, jahan `A`, `B`, `C` hain `T`, `T·x` aur `T·x^2` ke sums. `j` aage badhe to har `g` ek badhta hai aur `T(g+1) = 2·T(g) + 2^g`. Isliye `2^g`, `2^g·x`, `2^g·x^2` ke sums bhi rakho, jo bas double hote hain. Nayi position `T = 2` aur `2^0 = 1` ke saath aati hai. Chhe numbers aur ek pass kaafi hai, sab modulo `1000000007`.

## Code likho

Input padho, `totalPower` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:radio-power-of-every-ambulance-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: reduce karne se pehle multiply karke overflow, ya ghatane ke baad negative remainder.

**Jab subsets ka sum sirf ends par tika ho, to beech ko powers of two se gino.**
