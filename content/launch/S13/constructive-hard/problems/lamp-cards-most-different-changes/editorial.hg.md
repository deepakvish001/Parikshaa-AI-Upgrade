## Samasya

**Saare 2^k cards ko a se b tak aise rakho ki padosiyon ke XOR sabse zyada alag hon.**

```text
Input   Output
3 5 4   5 7 1 6 3 2 0 4
```

Badlaav 2, 6, 7, 5, 1, 2, 4 hain. Inme 6 alag hain, aur 5 se 4 tak ke kisi kram me 7 alag nahi hote.

## Samasya samjho

- Line me `2^k - 1` badlaav hain, aur koi badlaav 0 nahi hota.
- Har card ko ek hi number se XOR karo to badlaav wahi rehte hain. Isliye `a = 0`, aakhri card `a XOR b` wala case kaafi hai.
- `k = 1` me ek hi badlaav hai aur wahi best hai.

> **Note:** `rule` 0 aur 1 wala polynomial hai. Is rule ke saath shift, finite field me 2 se multiplication hai.

## Hal tak pahuncho

### Example 1: k = 2, rule 7, a = 0, b = 2

`x = 2` se shuru karo. Shift 4 deta hai, aur 4 XOR 7 = 3. Phir 6 XOR 7 = 1, phir 2. Line `0 3 1 2` hai. Iske badlaav 3, 2, 3 hain, yaani 2 alag.

**Kyun ye example?** Isme wo ek dohraya hua badlaav dikhta hai jisse koi nahi bach sakta.

### Brute force

Line ek ek card karke banao aur peeche lauto. 32 cards me bhi bahut zyada time lagta hai.

### Optimal

Saare badlaavon ka XOR `a XOR b` hai, jo 0 nahi hai. Agar saare `2^k - 1` badlaav alag hote, to wo saare nonzero numbers hote, aur `k ≥ 2` me unka XOR 0 hai. Isliye limit `2^k - 2` hai. Ab field me `next(x) = 2x` lo. `x XOR 2x` yaani `3 · x`, aur alag `x` ke liye ye alag hai. Aisa rule chuno jisme 2 ki powers saare nonzero numbers par jaayen. Tab un sab par chalne me `2^k - 2` alag badlaav milte hain. Walk ko `a XOR b` ke baad se shuru karo taaki wo wahin khatam ho, aur aage `0` rakho. Extra badlaav sirf kisi ek ko dohra sakta hai. Ant me sabko `a` se XOR karo.

## Code likho

Input padho, `cardOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lamp-cards-most-different-chan-run]]

Time complexity O(2^k) for the line, a few times this to find the number for the shift rule hai aur extra space O(2^k) hai.

Aam galti: aisa polynomial lena jiske factors nahi par cycle chhota hai, jaise `k = 8` me 283. Cycle par chalo aur uski lambai check karo.

**Limit ek XOR se sabit karo, phir field multiplication se us tak pahuncho.**
