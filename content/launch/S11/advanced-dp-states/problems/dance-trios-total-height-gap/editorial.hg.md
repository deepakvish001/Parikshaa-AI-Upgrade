## Samasya

**Teen ki teams me wo splits gino jinke gaps ka jod zyada se zyada `limit` ho.**

```text
Input         Output
6 6           1
1 6 2 7 3 8
```

Heights do tang blocks banati hain, 1 se 3 aur 6 se 8. Jo team dono blocks se dancers leti hai uska gap kam se kam 3 hai, aur phir doosri mili-juli team total ko 6 se upar le jaati hai.

## Samasya samjho

- Team ka gap sirf uske sabse chhote aur sabse lambe dancer par nirbhar hai.
- Height se sort karne par sabse chhota pehle aata hai aur sabse lamba aakhri me.
- Barabar height wale dancers bhi alag splits dete hain.

> **Note:** Ye kabhi yaad nahi rakhna padta ki khuli teams kis height se shuru hui thi.

## Hal tak pahuncho

### Example 1: height ke chaar kadam

Heights 2, 3, 7. Height 2 wala dancer team kholta hai. 1 ka kadam us ek khuli team ne diya. Dancer 3 usme judta hai. Agla 4 ka kadam ek baar diya. Dancer 7 use poora karta hai. Total 5 hai, jo 7 minus 2 hai.

**Kyun ye example?** Gap kadam dar kadam jamaa hota hai, to team ki shuruaat store karne ki zaroorat nahi.

### Brute force

Ek ke baad ek dancer ke partners chunna har split par jaata hai. 60 dancers ke liye ye 10^50 se zyada hai.

### Optimal

Heights sort karo. State me ek dancer wali khuli teams, do dancers wali khuli teams, aur ab tak ka gap hai. Agle dancer se pehle `(one + two) · step` jodo. Dancer ya to team kholta hai, `one` teams me se kisi me judta hai, ya `two` teams me se kisi ko poora karta hai. Jo state bache dancers se poori nahi ho sakti, use chhod do.

## Code likho

Input padho, `countTrios` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dance-trios-total-height-gap-run]]

Time complexity O(n³ · limit) hai aur extra space O(n² · limit) hai.

Aam galti: judne layak teams ki ginti se guna karna bhool jaana. Un teams me alag log hain.

**max minus min ka jod, padosi kadmon guna khule groups ki ginti ka jod ban jaata hai.**
