## Samasya

**Non-empty group ke numbers ka sabse bada OR batao, aur use paane wale groups gino.**

```text
Input   Output
3       3 5
3 1 2
```

3, 1 aur 2 ka OR 3 hai. Pehle player wala har group 3 deta hai, aise chaar groups hain, aur 1 aur 2 ka group bhi 3 deta hai.

## Samasya samjho

- Bit `b` ek shot hai, isliye OR matlab shots ka union.
- Sabse bada OR sabhi numbers ka OR hai, kyunki jodne se koi bit nahi hatta.
- Groups players se bante hain, isliye barabar numbers bhi alag gine jaate hain.

> **Note:** Sab zero hon to empty group ka OR bhi 0 hai, par wo allowed nahi.

## Hal tak pahuncho

### Example 1: same shots wale do players

4, 4 aur 1 lo. Sab ka OR 5 hai. Group me value 1 wala player aur dono 4 me se kam se kam ek chahiye. Isse teen groups bante hain: har 4 ke saath 1, aur dono 4 ke saath 1.

**Kyun ye example?** Isse dikhta hai ki do barabar numbers alag groups dete hain, aur ek value akeli kabhi kaafi nahi.

### Brute force

2^n me se har group lo aur uske numbers ka OR shuru se nikaalo. 22 players par ye karib 90 million chhote steps hain, Python me bahut slow.

### Optimal

Har OR value ki ginti rakho, shuru me 0 par ek empty group. Har naye number x ke liye har purani value v se `v | x` wala naya group banta hai, to v ki ginti usme jodo. Ant me sabhi numbers ke OR wali ginti padho, aur wo OR 0 ho to 1 ghatao.

## Code likho

Input padho, `maxOrCount` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-teams-that-cover-most-run]]

Time complexity O(n · min(2^n, 2^17)) hai aur extra space O(min(2^n, 2^17)) hai.

Aam galti: pehle numbers ka set bana lena. Isse barabar players gayab ho jaate hain aur ginti chhoti aati hai.

**Jab bahut se subsets ki value same ho, to values gino, subsets nahi.**
