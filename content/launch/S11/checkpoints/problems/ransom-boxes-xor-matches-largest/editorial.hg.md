## Samasya

**Wo runs gino jinka XOR unke sabse bade number ke barabar ho.**

```text
Input     Output
4         5
3 1 2 3
```

Akele box hamesha chalte hain. Lambi runs me sirf `3 1 2 3` chalti hai: uska XOR 3 hai, aur 3 hi sabse bada hai.

## Samasya samjho

- Run ka XOR `prefix[r] ^ prefix[l-1]` hai.
- Sabse bada number repeat ho sakta hai, par har run ek hi baar ginni hai.
- Jawab karib 5 billion ho sakta hai.

> **Note:** Sabse bade number ko track karte hue sliding window yahan kaam nahi karti. Pehle sabse bada fix karo.

## Hal tak pahuncho

### Example 1: baaki cancel ho jaate hain

2 6 2 lo. XOR 2 ^ 6 ^ 2 = 6 hai, jo sabse bada hai, to poori line chalti hai. Run 2 6 ka XOR 4 hai, 6 nahi. Akele boxes 3 aur dete hain, to jawab 4 hai.

**Kyun ye example?** Run isliye chalti hai kyunki baaki numbers aapas me cancel hote hain, jo padosiyon wala koi niyam nahi dekh sakta.

### Brute force

Har left end try karo aur right badhao. 100000 boxes par ye 5 billion steps hain.

### Optimal

Maano a[i] run ka sabse left wala sabse bada number hai. Tab left end pichhle a[i] ya usse bade number ke baad hai, aur right end agle bade number se pehle. Stack se dono milte hain. Dono me se chhoti range par loop chalao. Wo end fix hote hi doosri prefix value pata hai: fix wali prefix XOR a[i]. Uski sorted positions me doosri range ke andar binary search karo. Har element zyada se zyada log n baar chhoti side me aata hai.

## Code likho

Input padho, `countRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ransom-boxes-xor-matches-large-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: barabar sabse bade numbers dono ko ek hi run ka maalik banne dena.

**Maximum chuno, chhoti side chalo, lambi side lookup karo.**
