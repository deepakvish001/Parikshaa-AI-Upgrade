## Samasya

**Page ki wo windows gino jo zyada se zyada ek padosi swap ke baad headline ke barabar hain.**

```text
Input          Output
news           3 1
newsenwsnwes
```

`news`, `enws` aur `nwes` positions 1, 5 aur 9 par hain. Pehli exact hai aur baaki do ko ek swap chahiye, to jawab 3 1 hai.

## Samasya samjho

- Swap window ke andar do aas paas ki jagahon ke beech hota hai.
- Do barabar letters swap karne se kuch nahi badalta, to exact window ek hi baar gini jaati hai.
- Positions 1 se gine jaate hain.

> **Note:** Swap window ke bilkul aakhir me, aakhri do letters par bhi ho sakta hai.

## Hal tak pahuncho

### Example 1: beech me ek ulti jodi

Headline `paper` aur window `papre` lo. Left se 3 letters milte hain. Agle do `r e` hain jabki headline me `e r` hai, yaani swap. Unke baad kuch nahi bacha, to window gini jaati hai.

**Kyun ye example?** Pehla farak hi tay kar deta hai ki akela possible swap kahan hai.

### Brute force

Har window par `m - 1` swaps me se har ek try karke compare karo. 2·10^5 letters par ye 10^10 steps se bahut zyada hai.

### Optimal

`p`, ek separator aur `t` ka Z-array banao; wo har window ke liye left se milne wale letters `a` deta hai. Dono strings ulti karke wahi karo, right se `b` milta hai. Agar `a`, `m` hai to window exact hai. Warna akela swap jo kaam kar sakta hai wo jagah `a` aur `a + 1` par hai: window ke do letters headline ke do letters ke cross hone chahiye, aur baaki sab milna chahiye, yaani `b >= m - a - 2`.

## Code likho

Input padho, `findHeadline` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:typist-swapped-neighbour-lette-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: do galat padosi wali kisi bhi window ko maan lena, bina check kiye ki wo ulte hain.

**Dono taraf ki match length "ek chhoti galti" ko constant time check bana deti hai.**
