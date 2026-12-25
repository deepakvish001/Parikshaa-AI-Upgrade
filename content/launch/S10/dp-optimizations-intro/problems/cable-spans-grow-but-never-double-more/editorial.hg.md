## Samasya

**Khambe 1 se shuru hone wale route ke points ka sabse bada total batao.**

```text
Input        Output
5            17
0 2 4 8 12
1 5 2 6 3
```

Positions 0, 2, 4, 8, 12 par har span pichhle aur uske dugne ke beech hai, to paancho khambe liye jaate hain aur total 17 hai.

## Samasya samjho

- Route khambe 1 se shuru hota hai aur sirf aage badhta hai.
- Span route par lagataar do positions ka farak hai.
- Points negative ho sakte hain, isliye lamba route hamesha achha nahi.

> **Note:** Kharab points wala khamba bhi kisi achhe khambe tak pahunchne ke liye zaroori ho sakta hai.

## Hal tak pahuncho

### Example 1: ek kamzor route jo aage jaata hai

Positions 0, 4, 8, 12 aur points 0, −5, 10, 100 lo. Route 0, 8 ke position 8 par 10 points hain, par agla gap 4 hai, jo uske 8 wale span se chhota hai. Route 0, 4, 8 ke wahan sirf 5 points hain, par uska aakhri span 4 hai, to wo 12 tak jaata hai aur 105 banata hai. 0 se seedha 12 kudne par sirf 100 milte hain.

**Kyun ye example?** Isse dikhta hai ki aakhri span utna hi zaroori hai jitna total. Har khambe par ek number kaafi nahi.

### Brute force

Aakhri do khambon ke har pair ke liye best total rakho, aur use unse pehle ka har khamba try karke nikaalo. 1500 khambon par ye Python me karib 5 · 10^8 steps hai, bahut slow.

### Optimal

`dp[j][i]` us route ka best total hai jo j se i wale span par khatam hota hai. Tab `dp[i][k]`, `v[k]` plus wo sabse bada `dp[j][i]` hai jisme `d / 2 ≤ x[i] − x[j] ≤ d` ho, jahan `d = x[k] − x[i]`. i fix karo aur k ko right le jao, to d badhta hai. Allowed span lengths ke dono sire bhi upar jaate hain. j ko i − 1 se neeche chalao: span d se bada na ho to ghatti values wali queue me daalo, aur dugna span d se kam ho to aage se nikaalo. Aage wala maximum hai. Har j ek baar aata aur jaata hai, to ek beech wala khamba O(n) leta hai. Pehla span free hai: `dp[1][k]` dono khambon ka jod hai.

## Code likho

Input padho, `bestRoute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cable-spans-grow-but-never-dou-run]]

Time complexity O(n²) hai aur extra space O(n²) hai.

Aam galti: har khambe ka sirf best route rakhna. Kam total par behtar aakhri span wala baad me jeet sakta hai.

**Jab agla step pichhle step par tika ho, to state aakhri do points banao, aur har beech wale point ke liye window khiskao.**
