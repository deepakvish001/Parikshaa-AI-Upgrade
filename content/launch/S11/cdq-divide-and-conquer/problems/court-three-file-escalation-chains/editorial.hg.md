## Samasya

**Files ke aise triples gino jo shelf kram me, claim value me (strictly) aur pages me (bina ghate) upar jaate hain.**

```text
Input   Output
4       2
2 1
5 3
4 2
7 3
```

File 2 beech me ho to usse pehle 1 aur baad me 1 sahi file hai, yaani 1 chain. File 3 beech me ho to 1 aur. File 1 aur 4 beech me nahi ho sakti.

## Samasya samjho

- Chain ki teen files kahin bhi ho sakti hain, sirf padosi nahi.
- Value strictly badhni chahiye, pages barabar reh sakte hain.
- Jawab lagbhag 2·10^13 tak ja sakta hai, isliye 64 bit chahiye.

> **Note:** Triples itne zyada hain ki ek-ek nahi gin sakte, groups me ginna padta hai.

## Hal tak pahuncho

### Example 1: paanch files, ek tie ke saath

(value, pages) = (1,2), (3,2), (3,5), (4,6), (5,6) lo. Beech me (3,2) ho to left me 1 file aur right me 2, yaani 2. (3,5) ke liye left 1 aur right 2, yaani 2. (4,6) ke liye left 3 aur right 1, yaani 3. Total 7.

**Kyun ye example?** File 2 aur 3 ki value barabar hai, isliye wo kabhi ek chain me nahi aati.

### Brute force

Saare triples check karo. 50000 files me wo lagbhag 2·10^13 hain.

### Optimal

Har chain ki theek ek beech wali file hoti hai. To jawab left[j]·right[j] ka jod hai. left[j] me wo pehle wali files hain jinki value chhoti aur pages zyada nahi: teen shartein. Positions ko do halves me todo. Dono halves value se sorted rakho, right half par chalo, aur pehle har chhoti value wali left file ko pages wale Fenwick tree me daalo. Halves ka size 1, 2, 4 aise badhao, to har pair ek hi baar ginta hai. right[j] ke liye shelf ulta karo aur har number x ko 100001 − x bana do: wahi function chal jaata hai.

## Code likho

Input padho, `countChains` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:court-three-file-escalation-ch-run]]

Time complexity O(n log^2 n) hai aur extra space O(n + max p) hai.

Aam galti: values par `<=` lagana, ya total ko 32-bit integer me rakhna.

**Chain ke triples me beech wala fix karo aur dono taraf alag gino.**
