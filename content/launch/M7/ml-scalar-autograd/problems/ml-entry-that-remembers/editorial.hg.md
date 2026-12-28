## Samasya

**Aisa number banao jo un do entries aur us operation ko yaad rakhe jinse wo bana, aur uska poora hisaab text mein likho.**

```text
Input       Output
2           78.000000 mul 6
5           (((4 + 2.5) * 3) * 4)
leaf 4      2.250000 mul 2
leaf 2.5    (-1.5 * -1.5)
add 0 1
muln 2 3
mul 3 0
2
leaf -1.5
mul 0 0
```

4 + 2.5 hota hai 6.5, seedhe 3 se guna karke 19.5, aur 4 se guna karke 78. 3 ek leaf ban gaya, isliye result ke peeche 6 entries hain.

## Samasya samjho

- `parents` mein khud entries hoti hain, unki values nahi. Tabhi aur peeche tak chal sakte ho.
- `how` batata hai ki operation kaunsa tha; sirf value dekhkar koi nahi bata sakta.
- Do jagah lagi entry phir bhi ek hi entry hai, aur ek baar gini jaati hai.

> **Note:** Links hamesha peeche ki taraf jaate hain, result se un cheezon tak jinse wo bana. Aage chalkar slopes isi disha mein chalenge.

## Hal tak pahuncho

### Example 1: bill jisme ek daam do baar laga

Leaf 6. Phir `6 + 1` se 7 bana, parents 6 aur ek nayi leaf 1. Phir 7 ko pehli leaf se guna karke 42 bana, parents 7 aur 6. Text hai `((6 + 1) * 6)` aur iske peeche 3 + 1 = 4 entries hain.

**Kyun ye example?** Leaf 6 text mein do baar dikhti hai aur ginti mein ek baar: text ek tree hai, entries nahi.

### Brute force

Tape ki har line ke liye bana hua text aur line numbers ka set rakho. Kaam chalta hai, par har line apne se pehle ka poora text copy karti hai, chahe koi maange ya nahi.

### Optimal

Har operation ek nayi `Entry` return kare jisme value, parents ki jodi aur shabd ho. Ye constant kaam hai. Seedhe number ko pehle leaf mein lapet lo, taaki baaki code ko sirf entries dikhein. Text ke liye left parent se poochho, phir right parent se, aur dono jawab sign ke saath jod do.

## Code likho

Input padho, `written_out` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + L) hai aur extra space O(n + L) hai.

Aam galti: `__add__` ke andar `self.value` badal dena aur `self` return karna. Tab purani entry kho jaati hai, aur usse bani har cheez galat ateet dikhati hai.

**Number ko kabhi mat badlo; naya banao jo peeche ishaara kare.**
