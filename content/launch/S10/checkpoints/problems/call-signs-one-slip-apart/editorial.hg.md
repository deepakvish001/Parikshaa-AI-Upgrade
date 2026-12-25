## Samasya

**Flights ke wo pairs gino jinke call signs theek ek galti door hain.**

```text
Input   Output
5       8
AI12
AI21
AI1
AI13
AI12
```

Dono `AI12` flights `AI21`, `AI1` aur `AI13` ke saath pair banati hain, aur `AI1`, `AI13` aur `AI21` ke saath. Yaani 8 pairs.

## Samasya samjho

- Flights gini jaati hain, alag strings nahi, to copies multiply hoti hain.
- Swap do positions badalta hai, to wo ek badlav se kabhi nahi takraata.
- Drop length badalta hai, to wo dono me se kisi se nahi takraata.

> **Note:** Teeno tarah ki galti do strings ko do baar nahi jodti, to inhe seedha jod sakte ho.

## Hal tak pahuncho

### Example 1: chaar chhote call signs

`AB`, `BA`, `A` aur `AC` lo. `AB` aur `BA` swap hain. `A` drop se `AB` aur `AC` dono se banta hai, aur `BA` se bhi. `AB` aur `AC` ek badlav door hain. Yaani 5 pairs.

**Kyun ye example?** Teeno galtiyan aati hain, aur ek chhoti string teen doosri se judi hai.

### Brute force

Har flight pair ko character dar character check karo. 100000 flights par lagbhag 5 billion checks, bahut slow.

### Optimal

Pehle barabar strings gino. Badlav ke liye position i par star rakho aur same pattern wale pairs gino, minus barabar strings ke pairs. Swap ke liye swapped string tabhi dhoondo jab pehla letter chhota ho, taaki pair ek baar dikhe. Drop ke liye ek character hata kar dhoondo; barabar characters ke run me sirf ek baar hatao, kyunki result same aata hai.

## Code likho

Input padho, `closeCalls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:call-signs-one-slip-apart-run]]

Time complexity O(n · L · log n) hai aur extra space O(n · L) hai.

Aam galti: `AA` ki har position hata kar `A` ko do baar ginna.

**Saare pairs compare karne ki jagah chhoti string ke padosi banao.**
