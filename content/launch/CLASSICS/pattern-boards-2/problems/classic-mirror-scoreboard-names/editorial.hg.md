## Samasya

**String ke saare letters use karne wale har alag palindrome ko list karo.**

```text
Input   Output
aabb    abba
        baab
```

Letters do a aur do b hain. Palindrome left me ek ek rakhta hai, to sirf ab aur ba choices hain.

## Samasya samjho

- Har card theek ek baar use hota hai.
- Barabar letters me farak nahi kiya ja sakta.
- Odd length ke banner me beech me ek letter akela hota hai.

> **Note:** Do letters ki ginti odd ho to dono ko beech ki jagah chahiye, isliye jawab `none` hai.

## Hal tak pahuncho

### Example 1: ek odd letter

aaabb lo. Ginti a = 3 aur b = 2 hai, to sirf a odd hai aur beech me jaata hai. Aadhe cards ek a aur ek b hain. Half ab aur ba se ababa aur baaab bante hain.

**Kyun ye example?** Isse beech ka letter bhi dikhta hai aur ye bhi ki odd ginti ka aadha neeche round hota hai.

### Brute force

Saare n cards ki har permutation banao, palindromes rakho aur repeats hatao. 16 cards ke liye kharabon permutations hain.

### Optimal

Pehle letters gino aur do ya zyada odd hon to ruk jao. Phir pehla half poora banner tay kar deta hai. Har letter ko uski ginti ka aadha do aur backtrack karo: har jagah par wo har alag letter try karo jiska card bacha hai. Half bharte hi half, beech aur ulta half likho. Cards nahi, letters try karne se repeat kabhi nahi aata.

## Code likho

Input padho, `listPalindromes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mirror-scoreboard-name-run]]

Time complexity O((n/2)! · n) hai aur extra space O(n) besides the output hai.

Aam galti: har card ko alag maan kar permute karna, jisse ek hi banner baar baar print hota hai.

**Palindrome uske pehle half se tay ho jaata hai.**
