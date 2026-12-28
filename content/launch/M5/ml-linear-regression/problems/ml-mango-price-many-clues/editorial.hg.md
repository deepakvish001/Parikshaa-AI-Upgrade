## Samasya

**Base price aur har ishaare ka weight nikalo jisse galtiyon ke squares ka sum sabse kam ho, phir nayi petiyon ka bhaav batao.**

```text
Input    Output
1        10.000000000 3.000000000 -2.000000000
4 2 2    10.000000000 12.000000000
0 0 10
1 0 13
0 1 8
1 1 11
2 3
0 -1
```

Pehli peti ke dono ishaare 0 hain aur bhaav 10 hai, isliye base 10 hai. Pehla ishaara 3 jodta hai aur doosra 2 ghatata hai. Saare bhaav mil gaye, isse behtar kuch nahi ho sakta.

## Samasya samjho

- `theta` base price se shuru hota hai, phir weights ishaaron ke kram mein.
- Nayi petiyon ka bhaav diya nahi hai; use usi `theta` se nikalna hai.
- Table mein columns se bahut zyada rows ho sakti hain, isliye bilkul sahi fit ki ummeed nahi.

> **Note:** Agar galtiyan kisi column ke saath balance na hon, to us column ka weight thoda badalne se sum aur ghatega. Isliye har column par balance hi sabse achhi jagah ki pehchaan hai.

## Hal tak pahuncho

### Example 1: teen petiyan

Ek ishaara, values 0, 1, 2 aur bhaav 1, 2, 6. Square table ki pehli row 3, 3 aur doosri 3, 5 hai. Doosri taraf ki list 9 aur 14 hai. Solve karne par base 0.5 aur weight 2.5 milta hai. Galtiyan 0.5, -1, 0.5 hain: unka sum 0 hai, aur 0 · 0.5 - 1 + 2 · 0.5 = 0.

**Kyun ye example?** Dono balance check ek line mein aa jaate hain.

### Brute force

Rows par loop chala kar equations likho aur ek ek unknown hata kar solve karo. Ye sahi hai aur kisi library ki zaroorat nahi.

### Optimal

Matrix products do chhote steps mein square table aur list bana dete hain. System ek baar solve karo. Rows ki badi ginti sirf products mein lagti hai; system mein sirf `d + 1` unknowns hain.

## Code likho

Input padho, `price_from_clues` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d^2 + d^3) hai aur extra space O(n d) hai.

Aam galti: Har ishaare ko akela fit karna. Meethe aam bhaari bhi hon to dono ishaare unhi rupayon ka credit le lete hain.

**Aage ones, har column ka balance, aur ek chhota system solve.**
