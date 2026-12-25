## Samasya

**Range ke pahiye k se ghumao aur range ke digits ka total batao.**

```text
Input      Output
4 5        20
3 8 9 0    9
2 1 4      1
1 2 4 3
2 1 4
1 1 1 17
2 1 2
```

3, 8, 9, 0 ka total 20 hai. Meters 2 se 4 me 3 jodne par 3, 1, 2, 3 bante hain, yaani 9. Phir meter 1 17 se ghoom kar 0 par aata hai, to meters 1 aur 2 ka total 1.

## Samasya samjho

- Meter ka sirf aakhri digit matter karta hai.
- Bahut bada `k` bhi `k % 10` jaisa hai.
- Sawaal pehle ke saare events dekhta hai.

> **Note:** Seedha sum update nahi ho sakta, kyunki pata nahi kitne pahiye 9 paar karte hain.

## Hal tak pahuncho

### Example 1: teen pahiye

Pahiye 7, 2, 7 lo. Gintiyan hain: digit 7 do baar, digit 2 ek baar, to total 16. Sabko 5 se ghumao: gintiyan digit 2 do baar aur digit 7 ek baar ho jaati hain, aur total 11.

**Kyun ye example?** Isse dikhta hai ki das gintiyan poore packet me khisakti hain, ek ek pahiya dekhe bina.

### Brute force

Ek ek pahiya ghumao aur jodo. Sabse bade size par karib 3 billion steps.

### Optimal

Segment tree ka node rakhta hai ki das digits me se har ek par kitne pahiye hain. k jodna ginti d ko d + k mod 10 par le jaata hai, to node das steps me badal jaata hai. Node ek pending shift bhi rakhta hai; do shift mod 10 me jud jaate hain. Sawaal cover hue nodes par d guna count[d] jodta hai.

## Code likho

Input padho, `dialSum` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:meter-last-wheel-digit-total-run]]

Time complexity O(10 · (n + q log n)) hai aur extra space O(10 n) hai.

Aam galti: pending shift par naya k likh dena. Bachchon tak koi pahunche usse pehle node ko kai turns mil sakte hain.

**Jab values bahut chhoti hon, unki gintiyan rakho aur lazy tag se gintiyan khiskao.**
