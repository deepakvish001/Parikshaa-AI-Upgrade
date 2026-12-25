## Samasya

**Blocks me diye strand me kam se kam do colours wale alag patterns gino.**

```text
Input         Output
6             21
abcabc
1 1 2 1 1 2
```

Strand `abccabcc` me mixed pattern ki 26 jagah hain, aur paanch patterns do baar aate hain. To 26 - 5 = 21.

## Samasya samjho

- Pattern block ke andar se shuru ya khatam ho sakta hai.
- Alag patterns ek baar gine jaate hain, chahe kahin bhi aayein.
- Strand me ek billion beads ho sakte hain, to use poora kabhi nahi likh sakte.

> **Note:** Ginti karib 2.5 * 10^17 ho sakti hai, to 64 bits use karo.

## Hal tak pahuncho

### Example 1: ek colour ke peeche do baaki hisse

`a 2, b 1, a 1, b 3` lo. `a` ke peeche baaki hisse `babbb` aur `bbb` hain, jinme `b` common hai. `p = 1` ke liye unke 5 + 3 - 1 = 7 alag prefixes hain. `p = 2` ke liye sirf pehla block kaafi bada hai: 5 prefixes. `b` ke peeche `abbb` hai, 4 prefixes ke saath. Jawab 7 + 5 + 4 = 16 hai.

**Kyun ye example?** Do baaki hisse ek block ka hissa share karte hain, aur `p` badhne par unme se ek nikal jaata hai.

### Brute force

Saare beads likho aur substrings jama karo. 10^9 beads ke saath ye namumkin hai.

### Optimal

Mixed pattern `p` beads ka pehla run hai aur phir agle block par shuru hone wale baaki hisse ka prefix. Fixed colour aur `p` ke liye ginti kuch baaki hisson ke prefixes ka union hai: unki lengths minus sorted order me padosiyon ke common beads. Ye order `p` par depend nahi karta. To blocks par suffix array banao, common prefixes beads me naapo, aur har colour ki linked list rakho. Blocks chhote se bade tak delete karo. Deletion do padosiyon ko jodta hai, aur unka common prefix purane do me se chhota wala hai.

## Code likho

Input padho, `twoColour` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:strand-written-in-blocks-run]]

Time complexity O(m log^2 m) hai aur extra space O(m) hai.

Aam galti: blocks ko sirf barabar ya alag maanna. Blocks `b 2` aur `b 5` me phir bhi 2 beads common hain.

**Blocks wali string me sirf pehla aur aakhri run adhoora hota hai, to block starts sort karo aur pehle run ko ek number maano.**
