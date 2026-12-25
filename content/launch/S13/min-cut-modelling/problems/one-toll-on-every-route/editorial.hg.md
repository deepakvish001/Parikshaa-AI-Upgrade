## Samasya

**Booths ka sabse sasta set nikaalo jise `1` se `n` ka har route theek ek baar mile.**

```text
Input   Output
5 6     7
1 2 4
1 3 3
2 4 2
3 4 6
4 5 7
2 5 3
```

Junction 1 se nikalne wali do roads ka kharch 4 + 3 = 7 hai. Junction 1 ko junction 5 se alag karne ke baaki tarike, jaise junction 5 me aane wali do roads 7 + 3 = 10 me, mehnge hain.

## Samasya samjho

- Route loops me ghoom sakta hai, to kisi route ke loop wali road par booth kabhi nahi ho sakta.
- Jis road ko koi route use nahi karta, wo matter nahi karti: use booth nahi chahiye aur wo kuch nahi rokti.
- Koi bhi route na ho to jawab `0` hai.

> **Note:** Jawab `-1` theek tab hota hai jab car bazaar se wapas exit tak ja sakti hai.

## Hal tak pahuncho

### Example 1: ek sasta cut jo do baar paar hota hai

Ye roads lo: 1 -> 2 kharch 1, 3 -> 4 kharch 1, 2 -> 3 kharch 5, 1 -> 3 kharch 9 aur 2 -> 4 kharch 9. 1 -> 2 aur 3 -> 4 ke booths 2 rupaye me har route rokte hain, par route 1, 2, 3, 4 do baar toll deta hai. Sabse accha sahi chunaav 1 -> 2 aur 1 -> 3 hai, 10 me.

**Kyun ye example?** Isse dikhta hai ki aam minimum cut kaafi nahi hai.

### Brute force

Booths ka har set jaanchne me `2^m` rounds lagte hain, 3000 roads par namumkin.

### Optimal

Junction ko "unpaid" ya "paid" kaho. Unpaid se paid jaane wali har road par booth hota hai. Koi useful road paid se unpaid nahi ja sakti, to har useful road ko wapas ek unlimited edge do. Tab minimum cut aisa split kabhi nahi chunta. Unlimited size ka flow matlab -1.

## Code likho

Input padho, `cheapestTolls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-toll-on-every-route-run]]

Time complexity O(n^2 · m) worst case for Dinic, far less in practice hai aur extra space O(n + m) hai.

Aam galti: jo roads kisi route par nahi hain unke liye bhi back edges jodna. Wo acche chunaav rok dete hain.

**Unlimited edge kehti hai "sides ka ye jodaa allowed nahi hai".**
