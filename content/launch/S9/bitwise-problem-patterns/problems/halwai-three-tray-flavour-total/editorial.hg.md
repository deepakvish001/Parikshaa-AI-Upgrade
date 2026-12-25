## Samasya

**Har tray se ek mithai lene ke har tareeke par `(a | b) & c` jodo, modulo 1000000007.**

```text
Input   Output
2       18
1 2
4 0
7 10
```

Tray A me 1, 2, tray B me 4, 0 aur tray C me 7, 10 hai. A aur B ke chaar mix 5, 1, 6 aur 2 hain. Mithai 7 ke saath score ka jod 14 hai. Mithai 10 ke saath score 0, 0, 2 aur 2 hain, jinka jod 4 hai. Aathon boxes ka total 18 hai.

## Samasya samjho

- Flavour number flavours ka set hai, har flavour ka ek bit.
- `a | b` me bit tab hai jab dono me se kam se kam ek me ho.
- `& c` sirf wahi bits rakhta hai jo `c` me bhi hain.
- Boxes `n` ki power 3 hain, to unki list nahi ban sakti.

> **Note:** Bits ek dusre par asar nahi daalte, isliye har bit akele gini ja sakti hai.

## Hal tak pahuncho

### Example 1: ek bit, har tray me do mithaiyan

Sirf bit 0 dekho, A = 3, 2, B = 0, 1 aur C = 1, 1. A ki ek mithai me bit nahi aur B ki ek me nahi, to 4 me se sirf 1 pair me bit nahi aur 3 pairs me hai. C ki dono mithaiyon me hai. To 3 × 2 = 6 boxes me ye bit hai, aur har box 1 jodta hai.

**Kyun ye example?** Ek pair me bit dono taraf hai, aur use ek hi baar ginna hai, do baar nahi.

### Brute force

Saare triples try karo. Har tray me 25000 mithaiyan hon to ye 15 hazaar billion se zyada boxes hain, bahut slow.

### Optimal

Score apne bits ke 2^k ka jod hai. Isliye total har bit ke liye 2^k guna us bit wale boxes ki ginti ka jod hai. Bit k ke liye `noA` aur `noB` bina bit wali mithaiyan hain. Achhe pairs `n·n − noA·noB` hain. Inhe C ki bit wali mithaiyon se guna karo. Har guna ke baad remainder lo.

## Code likho

Input padho, `flavourTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:halwai-three-tray-flavour-tota-run]]

Time complexity O(30 n) hai aur extra space O(1) hai.

Aam galti: A ke pairs aur B ke pairs ko jod dena, jisse common pair do baar gina jaata hai.

**Kai chunavon par bitwise expression jodna ho, to ek baar me ek bit ke chunav gino.**
