## Samasya

**Har letter ka case chun kar banne wale saare codes dictionary order me print karo.**

```text
Input   Output
a7      A7
        a7
```

`a` capital ya small ho sakta hai aur `7` wahi rehta hai, to do codes bante hain, pehle `A7`.

## Samasya samjho

- Digit ek choice deta hai, letter do.
- `s` me likha case sirf shuruaat hai; dono cases print hote hain.
- `k` letters ho to theek `2^k` codes bante hain.

> **Note:** Capitals ke character codes small letters se chhote hain, isliye capital pehle try karna hai.

## Hal tak pahuncho

### Example 1: ek letter wala code

`4x` ke liye: 4 copy hota hai. x par pehle `X` rakho aur `4X` save karo. Use hatao, `x` rakho aur `4x` save karo.

**Kyun ye example?** Isse ek fixed position aur ek branching position dono dikhti hain.

### Brute force

0 se 2^k − 1 tak gino, bits se har code banao, phir sort karo. Chalta hai, par recursion me sorting nahi chahiye.

### Optimal

Ek path ke saath string par chalo. Digit par use jodo aur aage jao. Letter par capital jodo aur aage jao, phir small jodo aur aage jao. Wapas aate waqt joda hua hata do. Poori length ka path ek code hai, aur codes order me aate hain.

## Code likho

Input padho, `badgeCases` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-school-badge-letter-ca-run]]

Time complexity O(2^k · n) hai aur extra space O(n), not counting the output hai.

Aam galti: digits par bhi branch karna. Dono branches same hain, to kaam bekaar me double hota hai aur 40 characters kabhi khatam nahi hote.

**Branch wahin karo jahan sach me choice ho.**
