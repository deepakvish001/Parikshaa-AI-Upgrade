## Samasya

**Kya purana chart catalogue ka ek card aur uske neeche ki har cheez ke barabar hai?**

```text
Input   Output
4 2     1
7 2 3
4 4 0
9 0 0
2 0 0
4 2 0
2 0 0
```

Catalogue ke card 2 ka code 4 hai, neeche code 2 wala left card hai, aur kuch nahi. Chart bhi yahi hai, to jawab 1 hai.

## Samasya samjho

- Branch ek card se shuru hoti hai aur uske neeche ke saare cards leti hai. Kuch cards chhod nahi sakte.
- Left aur right ka matlab hai: same codes doosri taraf hon to tree alag hai.
- Codes repeat ho sakte hain, isliye kai cards start ho sakte hain.

> **Note:** Card numbers sirf ye batate hain ki cards kaise jude hain. Trees codes aur shape se milaye jaate hain, numbers se nahi.

## Hal tak pahuncho

### Example 1: match jo doosri koshish me milta hai

Catalogue: upar code 8, uska left child code 8, aur uska left child code 3. Chart: code 8 jiska left child 3 hai. Top card se shuru karne par fail hota hai, kyunki uske left child ka code 8 hai, 3 nahi. Doosre card se shuru karne par codes aur khaali jagah dono milte hain, to jawab haan hai.

**Kyun ye example?** Sahi top code wala pehla card jawab nahi hai. Har start ko mauka dena padta hai.

### Brute force

Har catalogue card ko start maan kar joda joda milao. Repeat codes wali lambi chain me har start hazaron cards chal sakta hai, yaani karib 100 million steps.

### Optimal

Tree ko card, phir left hissa, phir right hissa likho, aur gayab child ke liye 20001 jaisa mark likho. Marks ke saath ek list sirf ek hi tree batati hai, aur har branch badi list ka ek lagataar tukda hoti hai. To sawaal text me pattern dhoondne ka ban jaata hai. KMP ise linear time me karta hai: mismatch ke baad yaad rakhta hai ki pattern ka kitna hissa abhi bhi fit hai, aur text me kabhi peeche nahi jaata. Dono lists stack se banao, taaki lambi chain me deep recursion na ho.

## Code likho

Input padho, `isBranch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-library-catalogue-bran-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: gayab cards ke marks chhod dena. Tab do alag shapes ki list same ho jaati hai, aur galat chart par haan bol dete ho.

**Null marks ke saath preorder tree ko ek aisi string bana deta hai jo use poora batati hai.**
