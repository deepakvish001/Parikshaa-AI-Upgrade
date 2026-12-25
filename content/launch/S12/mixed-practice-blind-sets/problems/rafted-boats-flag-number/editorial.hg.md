## Samasya

**Boats ke wo hisse gino jinke codes ka OR hisse ki boats ki ginti ke barabar ho.**

```text
Input   Output
3       2
1 2 3
```

`1 2 3` me akeli pehli boat match karti hai, aur poora hissa bhi, OR 3 aur length 3.

## Samasya samjho

- Group number OR hai, to boat jodne se wo kabhi chhota nahi hota.
- Length har boat par theek 1 badhti hai, to dono kai baar aapas me cross kar sakte hain.
- Code 0 bina bit jode length badhata hai.

> **Note:** Two pointers yahan kaam nahi karte, kyunki barabari ka koi side hamesha ke liye aage nahi rehta.

## Hal tak pahuncho

### Example 1: ek lamba shaant group

Codes `0 0 0 4` lo. Aakhri boat par khatam hone wale har start ka OR 4 hai. Length 4 honi chahiye, to start pehli boat hai, aur wo range me hai. Teesri boat par har OR 0 hai, aur koi length 0 nahi hoti.

**Kyun ye example?** Isse dikhta hai ki ek OR value bahut saare starts ko dhakti hai, aur length unme se ek chunti hai.

### Brute force

Har start try karo aur right ki taraf badhao. 100000 boats ke liye ye karib 5 billion steps hai.

### Optimal

Aakhri boat tay karo. Left jaate hue OR tabhi badalta hai jab nayi bit aaye, to uski zyada se zyada lagbhag 18 alag values hoti hain. Ye values pichli boat wali values se banao: har ek ko naye code se OR karo aur jo padosi barabar ho gaye unhe jodo, starts ki poori range rakhte hue. Value `v` ke liye sirf start `r - v + 1` length `v` deta hai, to check karo ki wo `v` ki range me hai ya nahi.

## Code likho

Input padho, `matchingGroups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rafted-boats-flag-number-run]]

Time complexity O(n log A) hai aur extra space O(log A) hai.

Aam galti: jodte waqt har OR value ka sirf ek start rakhna, jisse lambe groups chhoot jaate hain.

**Har end par thode se alag OR, har ek ke saath starts ki range.**
