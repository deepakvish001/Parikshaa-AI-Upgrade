## Samasya

**Har round me dugne hote message ki ek position ka letter batao.**

```text
Input   Output
4 13    a
```

4 rounds ke baad beech 8 hai. Position 13 right hisse me hai, to wo round 3 ki position 5 hai, flipped. Wahan beech 4 hai, to wo round 2 ki position 1 hai, phir flipped. Do flips ke baad small a milta hai.

## Samasya samjho

- `k` rounds ke baad length `2^k − 1` hoti hai.
- Round `k` ka naya letter theek position `2^(k−1)` par hota hai.
- Copy me letters ka kram wahi rehta hai, sirf case badalta hai.

> **Note:** 26 rounds me message me karib 67 million letters hote hain. Unme se ek bhi memory me rakhne ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: right hisse ki ek position

`k = 3` aur `m = 5` lo. Beech 4 hai, to position 5 round 2 ki position 1 hai, ek flip ke saath. Round 2 me beech 2 hai, to left me round 1 par jaate hain. Wahan position 1 `a` hai, aur ek flip se `A` banta hai.

**Kyun ye example?** Isme ek baar right aur ek baar left jaate hain, to shift aur flip dono kaam aate hain.

### Brute force

String round dar round banao aur letter padho. String har baar dugni hoti hai, to memory aur time 2 ki power k ki tarah badhte hain.

### Optimal

Round `k` par `m` ko beech se milao. Barabar ho to jawab round `k` ka letter hai. Chhota ho to bina badlaav ke round `k − 1` par jao. Bada ho to beech ghatao, ek round neeche jao aur flip palat do.

## Code likho

Input padho, `signalLetter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:doubling-radio-message-from-or-run]]

Time complexity O(k) hai aur extra space O(k) hai.

Aam galti: ye sochna ki do flips ke baad bhi letter capital rahega. Even flips se kuch nahi badalta.

**Dugni hoti string ki ek jagah padhni ho to string mat banao, us jagah ko neeche tak follow karo.**
