## Samasya

**Kheton ko k shifts me aise baanto ki (khet × minutes) ka sum sabse chhota ho.**

```text
Input       Output
5 2         20
1 1 2 2 2
```

Do shifts me block 1 1 2 ki cost 3 × 4 hai aur block 2 2 ki 2 × 4, milakar 20.

## Samasya samjho

- Shift ki cost kheton ki ginti guna total minutes hai.
- Khet kisi bhi tarah group ho sakte hain, input ka order matlab nahi rakhta.
- Theek `k` shifts hoti hain, koi khaali nahi.

> **Note:** Zyada shifts kabhi nuksaan nahi karti, kyunki shift todne se dono factor ghatte hain.

## Hal tak pahuncho

### Example 1: ek alag list

Minutes 1 1 1 9 aur 2 shifts lo. 9 ko akela rakhne par cost 3 × 3 + 9 = 18 hai. Do-do ka split 4 + 20 = 24 leta hai. Yaani lambe khet ko chhoti shift chahiye.

**Kyun ye example?** Isse dikhta hai ki jab minutes bahut alag hon to shift sizes barabar se door hote hain.

### Brute force

Sort karo, phir har prefix ke liye har aakhri cut try karo. Ye O(k n²) hai, yahan lagbhag do billion steps.

### Optimal

Agar bheed wali shift me kisi chhoti shift se lamba khet ho, to dono ko swap karne se cost nahi badhti. Isliye sort ke baad har shift ek block hai. Block ki cost, size × sum, quadrangle inequality maanti hai, to best aakhri cut kabhi peeche nahi jaata. Layer ka beech wala prefix solve karo, phir har half ko uski allowed cut range ke saath.

## Code likho

Input padho, `leastGuard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:drip-shifts-guards-wait-least-run]]

Time complexity O(n log n · k) hai aur extra space O(n) hai.

Aam galti: sort kiye bina sirf input ke padosiyon ko group karna.

**Jab groups azaad hon to pehle sort karo, phir monotone cut dhundo.**
