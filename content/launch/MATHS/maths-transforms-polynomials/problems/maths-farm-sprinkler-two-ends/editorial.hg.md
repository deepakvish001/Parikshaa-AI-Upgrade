## Samasya

**Pehli L aur aakhri n-m+1-L kyaariyan saaf karo, aur beech ki kyaariyon ka paani batao.**

```text
Input       Output
5 2 2       1
2 5 7 9 6
1 1
```

Pattern 1 1 ke saath baayein ke starts strength 2 aur 3 se bed 0 aur 1 saaf karte hain. Daayein ke starts strength 6 aur 3 se bed 4 aur 3. Bed 2 me 7 - 3 - 3 = 1 bachta hai.

## Samasya samjho

- Start beds `n-m+1` hain, aur theek utni hi kyaariyan zero karni hain.
- Unknown strengths hain; poocha sirf bachi kyaariyon ka gaya hai.
- Saara hisaab modulo 998244353 hai.

> **Note:** `L = 0` par ye remainder wala polynomial division hai; `L = n-m+1` par aage se power series division.

## Hal tak pahuncho

### Example 1: ek bar, do sire

Kyaariyan `4 6 5`, pattern `2 1` aur `L = 1` lo. Start 0 ko bed 0 saaf karni hai, to uski strength 2 hai aur bed 1 me 4 bachta hai. Start 1 ko bed 2 saaf karni hai, to strength 5 aur bed 1 me -6.

**Kyun ye example?** Isse dikhta hai ki beech ki kyaari se dono taraf se paani jaata hai.

### Brute force

Bar ko start-start chalao, pehle `L` baayein se aur baaki daayein se. 80000 kyaari aur 40000 ke bar par ye karib 1.6 billion steps hai.

### Optimal

`L` se neeche wali kyaari `b` ko sirf `b` tak ke starts chhoote hain, to pehli `L` strengths `x^L` tak `q·g = f` hal karti hain: `f` ko `g` ke series inverse se multiply karo. Aakhri kyaariyon ko sirf baaki starts chhoote hain, to `f` aur `g` ulta karke wahi chalta hai. Dono inverse Newton method aur fast multiplication se aate hain. Ant me `q1·g` aur `L` se shift kiya `q2·g` ghatao aur bed `L` se `L+m-2` print karo.

## Code likho

Input padho, `leftOver` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-farm-sprinkler-two-ends-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: aam division chala kar uska remainder print karna. `L` 0 na ho to galat kyaariyan saaf hoti hain.

**Har sire ko alag dekho: use kaun chhoo sakta hai, wahi sab tay karta hai.**
