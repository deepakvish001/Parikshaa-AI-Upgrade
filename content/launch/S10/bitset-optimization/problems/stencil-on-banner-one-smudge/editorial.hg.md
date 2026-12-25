## Samasya

**Wo jagah gino jahan stencil banner se zyada se zyada ek chhed me disagree kare.**

```text
Input      Output
abdacexy   2 1
3
a
bc
d
```

Banner abdacexy hai. Jagah 1 har chhed par agree karti hai aur jagah 4 sirf aakhri chhed par fail hoti hai, to jawab 2 1 hai.

## Samasya samjho

- Chhed letters ka set hai, ek letter nahi.
- Ek disagreement maaf hai, do nahi.
- Sirf wahi jagah ginti me hain jahan poora stencil aata hai.

> **Note:** Ek jagah aur saare chhed ke bajaye ek chhed aur saari jagah socho.

## Hal tak pahuncho

### Example 1: do letters wala chhota banner

Banner abab aur chhed a, a lo. Jagah 1 par ab hai, ek disagreement. Jagah 2 par ba, ek. Jagah 3 par ab, ek. Teeno jagah good hain.

**Kyun ye example?** Stencil ki exact copy ke bina bhi jagah good ho sakti hai.

### Brute force

Har jagah ko chhed dar chhed check karo aur doosre disagreement par ruko. Ek hi letter wale banner par kuch jaldi nahi rukta, karib 2 billion comparisons.

### Optimal

Har letter ki positions ka bitset rakho. Chhed j ke liye uske letters ke bitsets OR karo aur j se neeche shift karo; bit p ab batata hai ki jagah p agree karti hai ya nahi. Jagah ek disagreement ke andar tab rehti hai jab wo exact thi, ya ek ke andar thi aur abhi agree karti hai. Phir exact sirf wahan rakho jahan agree ho.

## Code likho

Input padho, `stencilPlaces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stencil-on-banner-one-smudge-run]]

Time complexity O((L + m) · |s| / 64), L is the total number of letters in the holes hai aur extra space O(26 · |s| / 64) hai.

Aam galti: exact set ko pehle update karna. Tab doosra bitset chupchaap exact matching ban jaata hai.

**k galtiyan allow karni hon to k + 1 bitsets rakho aur dheele se sakht ki taraf update karo.**
