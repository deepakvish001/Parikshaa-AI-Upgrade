## Samasya

**Mirror, move aur flip ke beech brackets ki row sambhalo, aur passage pair karne ke kam se kam badlav batao.**

```text
Input     Output
6 8       2
(()))(    1
4 1 6     0
1 4 6     2
4 1 6     -1
3 6 6
4 1 6
2 1 1 5
4 1 6
4 2 4
```

Teesra jawab 0 mirror ki hui patti aur dobara bhare mark, dono ke baad hi aata hai.

## Samasya samjho

- Kind `1` reverse aur flip karta hai; kind `3` sirf flip.
- Kind `4` sirf passage ke baare me poochta hai aur kuch nahi badalta.
- Odd length par `-1`.

> **Note:** Jitna match ho sake karne ke baad passage `)))((` jaisa dikhta hai.

## Hal tak pahuncho

### Example 1: badlav ginna

`)))(((((` lo. Teen `)` aur paanch `(` bina jodi ke hain. Teen me se 2 badlo, to wo aapas me jud jaate hain aur ek bachta hai. Paanch me se bhi 2 badlo aur ek bachta hai. Bache `)` aur `(` ko ek-ek badlav aur chahiye: ceil(3/2) + ceil(5/2) = 5.

**Kyun ye example?** Dono ginti odd hain, yahi case hai jahan jod ka aadha 4 deta, jo kam hai.

### Brute force

Har event par list dobara banao aur passage scan karo, karib 10^9 steps.

### Optimal

`(` ko +1 aur `)` ko -1 maano. c sabse chhote prefix sum ka minus hai aur o total plus c. Jawab ceil(c/2) + ceil(o/2) hai. Treap har subtree ka sum aur sabse chhote-bade prefix aur suffix sums rakhta hai. Reversal prefix aur suffix values swap karta hai. Flip sab negate karke chhote aur bade ko badalta hai. Dono lazy flags alag hain, to mirror wali patti dono lagati hai.

## Code likho

Input padho, `pairingRepairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:turned-strip-quotation-marks-r-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: sirf minimum prefix rakhna, jo flip ya reversal ke baad kaam nahi aata.

**Wo sab store karo jisme operations tumhare jawab ko badal sakte hain.**
