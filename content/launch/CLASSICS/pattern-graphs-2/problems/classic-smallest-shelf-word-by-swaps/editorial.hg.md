## Samasya

**Sabse chhota word banao jab kuch jagahon ke pairs bina rok swap ho sakte hain.**

```text
Input    Output
zmbkac   acbkzm
3
1 3
3 5
2 6
```

Jagah 1, 3 aur 5 pairs se judi hain, to z, b aur a ko a, b, z rakha ja sakta hai. Jagah 2 aur 6 ke m aur c badalte hain. Jagah 4 par k rehta hai.

## Samasya samjho

- Pair `a b` jagah `a` aur `b` ki kitaabein aapas me badalne deta hai.
- Pairs baar baar use ho sakte hain.
- Sabse chhota matlab dictionary order me pehla, to sabse left wali jagahon ko sabse chhote letters milne chahiye.

> **Note:** Letter pairs ki chain se chal sakta hai, chahe uske shuru aur aakhir ko koi pair seedha na jodta ho.

## Hal tak pahuncho

### Example 1: paanch kitaabon ki shelf par do group

Word `edcba` lo, pairs 1 5 aur 2 4. Pehle group me jagah 1 aur 5 par e aur a hain, to wo a aur e ban jaata hai. Doosre me jagah 2 aur 4 par d aur b hain, to wo b aur d ban jaata hai. Jagah 3 waisi rehti hai. Word `abcde` hai.

**Kyun ye example?** Do alag group dikhate hain ki letters ek group se doosre me kabhi nahi jaate.

### Brute force

Ab tak mile har word par har pair lagao aur sabse chhota rakho. 12 kitaabon ki shelf se hi crore se zyada words ban sakte hain, to ye bahut jaldi fail ho jaata hai.

### Optimal

Jagahon ko nodes aur pairs ko edges samjho. Ek connected group ke andar edges par swaps se letters ka har arrangement ban sakta hai. Isliye har pair ki do jagahon ko union find se jodo. Har group ki jagah ikattha karo, jo left se right milti hain. Us group ke letters sort karo aur sabse chhota letter sabse left jagah ko do, phir agla agli ko. Koi group doosre par asar nahi karta, to har group apne aap best hai.

## Code likho

Input padho, `smallestShelf` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-smallest-shelf-word-by-run]]

Time complexity O((n + m) · α(n) + n log n) hai aur extra space O(n + m) hai.

Aam galti: swap tabhi karna jab word chhota bane. Chhote letter ko aage pahunchne ke liye kabhi kharab word se guzarna padta hai.

**Pairs par free swaps ka matlab hai har connected group ko alag se sort kar sakte ho.**
