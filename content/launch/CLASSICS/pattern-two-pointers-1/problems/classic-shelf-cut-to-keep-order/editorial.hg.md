## Samasya

**Kitabon ka sabse chhota block batao jise nikaalne par baaki non-decreasing kram me ho.**

```text
Input           Output
7               3
2 4 9 8 3 5 7
```

Sorted shuruaat 2 4 9 hai aur sorted end 3 5 7. 2 ke baad 3 5 7 rakhne par 4, 9, 8 nikalte hain, yaani 3 kitabein. Isse chhota block kaam nahi karta.

## Samasya samjho

- `a[i]` kitab par likha number hai, baayein se daayein padha hua.
- Jo bachta hai wo ek baayaan aur ek daayaan hissa hai; koi ek khaali ho sakta hai.
- Barabar padosi kram me maane jaate hain, aur sorted shelf ka jawab 0 hai.

> **Note:** Block ek hi tukda hai. Door door ki do kharab kitabein usi ek block me aani chahiye, beech ki sab kitabon ke saath.

## Hal tak pahuncho

### Example 1: do run jinhe jodna hai

3 7 8 2 6 9 lo. Sorted shuruaat 3 7 8 hai aur end 2 6 9. 3 rakho to daayaan hissa 6 se shuru hota hai, to 7, 8, 2 jaate hain: 3 kitabein. 3 7 rakho to wo 9 se shuru hota hai, to 8, 2, 6 jaate hain: 3 kitabein. 3 7 8 rakho tab bhi 9 se, to 2, 6 jaate hain: 2 kitabein.

**Kyun ye example?** Best choice poori shuruaat rakhti hai par end ka hissa chhodti hai, isliye dono siron ko chhota hone dena zaroori hai.

### Brute force

Har block try karke baaki check karo. 100000 kitabon par karib 5 billion blocks hain, bahut zyada.

### Optimal

Sabse lambi sorted shuruaat aur end nikaalo. Shuruaat ki har aakhri kitab `a[i]` ke liye end ke pehle sire se `j` ko tab tak badhao jab tak `a[j] >= a[i]` na ho. `a[i]` sirf badhta hai, isliye `j` peeche nahi jaata. Block me `j - i - 1` kitabein hain. Sirf ek side rakhne wale choices bhi gino.

## Code likho

Input padho, `shortestCut` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-shelf-cut-to-keep-orde-run]]

Time complexity O(n) hai aur extra space O(1) besides the array hai.

Aam galti: `a[j] > a[i]` maangna. Barabar numbers saath khade ho sakte hain.

**Jab ek pointer ki value sirf badhti hai, to doosra pointer sirf aage jaata hai.**
