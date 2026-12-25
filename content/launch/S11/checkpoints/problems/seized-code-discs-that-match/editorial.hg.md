## Samasya

**Wo disc pairs gino jo ghumane, palatne aur constant jodne ke baad same hain.**

```text
Input     Output
4 10      3
3 1 2 4
3 7 9 6
3 4 2 1
3 1 2 5
```

Disc 1, 2 aur 3 ka shape ek hai, to unse 3 pairs bante hain. Disc 4 ka shape alag hai.

## Samasya samjho

- Jodi jane wali value har pair ke liye alag ho sakti hai.
- Alag length wali discs kabhi match nahi karti.
- Palatne se padhne ki direction badalti hai, numbers nahi.

> **Note:** Saare k shifts try karna namumkin hai, kyunki k 10^9 tak ho sakta hai.

## Hal tak pahuncho

### Example 1: length 3 ki ek disc

k = 10 me disc 0 4 5 lo. Iske differences 4, 1, 5 hain, aakhri wala 5 se wapas 0 tak jata hai. Palatne par ye 5, 9, 6 ban jate hain. Least rotations (1,5,4) aur (5,9,6) hain, to naam (1,5,4) hai.

**Kyun ye example?** Isse dikhta hai ki shift gayab ho jata hai aur dono directions ka naam ek banta hai.

### Brute force

Har disc pair, har start aur dono directions milao. 10^5 discs par ye arbon comparisons hain.

### Optimal

Constant jodne par padosiyon ke differences nahi badalte, aur wo us constant tak disc ko tay kar dete hain. Disc ghumane se ye list ghumti hai. Palatne se list ulti hoti hai aur har value mod k me negate hoti hai. Isliye list ya ulti negated list ke sabse chhote rotations me jo chhota hai, wahi saari matching discs ka naam hai. Sabse chhota rotation two pointers se linear time me nikaalo, aur barabar naam map me gino.

## Code likho

Input padho, `matchingPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:seized-code-discs-that-match-run]]

Time complexity O(S · log n), S is the total length hai aur extra space O(S) hai.

Aam galti: differences ko ulta karna par unke sign na badalna.

**Constant differences se hatao, phir rotation least rotation se.**
