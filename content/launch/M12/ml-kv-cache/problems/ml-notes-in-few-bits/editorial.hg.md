## Samasya

**`b` bits prati number mein store ki gayi keys aur values se causal attention nikalo, aur batao ki outputs exact walon se kitna khiske.**

```text
Input      Output
1          0.000000 0.000000 10.000000 10.000000
2 1 4 1    2.000000 2.000000 7.000000 7.000000
0          1.000000
0
5
7
0 1 9 10
4 4 4 4
```

Ek bit sirf sabse chhota ya sabse bada bol sakta hai, isliye 0, 1, 9, 10 wapas 0, 0, 10, 10 padha jaata hai. 1 aur 9 dono 1 khiske, aur wahi sabse bada farq hai.

## Samasya samjho

- Har key row aur har value row ka apna minimum aur step hai.
- Token apni row bhi store se hi wapas padhta hai, exact wali nahi.
- Farq saare tokens aur saare `m` numbers par dekha jaata hai, bina sign ke.

> **Note:** Query sirf ek step ke liye rehti hai, isliye use kam bits mein store karne se kuch nahi bachta.

## Hal tak pahuncho

### Example 1: do bits ke saath chaar numbers ki row

Row 1, 2, 5, 7 ki range 6 hai aur 2 ke teen steps hain, isliye levels 1, 3, 5, 7 hain. Number 2 theek beech mein aata; input ka vaada hai ki aisa kabhi nahi hota. Uski jagah 2.2 ho to code 1 hai aur wo 3 padha jaata hai.

**Kyun ye example?** Isse dikhta hai ki chaar levels ke beech sirf teen steps hote hain.

### Brute force

Tokens ke saare pairs aur row ke saare numbers par loop chalao. 2000 tokens par ye 2 million pairs hain, do baar, har ek mein 20 numbers: plain Python mein bahut dheema.

### Optimal

Saari rows ka minimum aur step ek saath nikalo aur unhe column ki tarah rakho, taaki har row apna wala le. Phir ek matrix product saare scores deta hai. Baad ke tokens ki jagah minus infinity rakho, har row ka sabse bada score ghatao aur `exp` lo. Yahi exact rows ke saath karo aur compare karo.

## Code likho

Input padho, `few_bit_cache` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 (d + m)) hai aur extra space O(n^2) hai.

Aam galti: 0 wale step se divide karna. Nan apni row mein nahi rukta: wo baad ke har token ke scores mein ghus jaata hai.

**Har row ko uska apna scale do, to kam bits bhi kaafi door tak le jaate hain.**
