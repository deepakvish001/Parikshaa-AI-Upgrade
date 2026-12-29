## Samasya

**Load hue codes aur naam ko waisa banao jaisa insaan screen par padhta hai.**

```text
Input
1
{"text": "\ufeffV7 001,Asha\nV7 002,Bhola  Yadav\n", "typed": ["V7 001", "V7 002", "V7 003"]}

Output
{"found": ["Asha", "Bhola Yadav", null], "members": {"V7 001": "Asha", "V7 002": "Bhola Yadav"}}
```

Text `\ufeff` se shuru hota hai, ek nishaan jo kuch programs file ke aage likh dete hain. Purana code key ko uske saath rakhta hai, aur clerk key uske bina type karta hai. Dono barabar nahi hain, isliye pehla member kho jaata hai.

## Samasya samjho

- `strip()` `U+00A0`, `U+202F` aur tab hata deta hai, par `U+FEFF` aur `U+200B` nahi.
- Ek ke peeche ek jodi gayi files apne nishaan beech mein le aati hain.
- `U+200D` bhi dikhta nahi, par wo naam likhne ka hissa hai.

> **Note:** Asli file padhte waqt encoding `utf-8-sig` shuru ka nishaan hata deti hai. Beech ke nishaanon ka wo kuch nahi karti.

## Hal tak pahuncho

### Example 1: teen gadbad wali ek line

Line mein ek nishaan, ek space, `V3`, ek ajeeb space, `007`, ek comma aur `Ali` hai. Nishaan hatne ke baad aage ek space bachta hai. `V3 007` ko har space par kaat kar ek space se jodne par saaf code milta hai.

**Kyun ye example?** Isse dikhta hai ki kram zaroori hai: nishaan pehle hatao, warna wo apne peeche ke space ko bacha leta hai.

### Brute force

Dikhne wala text letter dar letter banao: do characters chhodo, gap yaad rakho, agle letter se pehle ek space likho. Ye sahi hai aur library nahi chahiye, par problem se lamba hai.

### Optimal

Poore text mein dono characters ko khaali se badlo. Phir line dar line chalo, ab khaali ho chuki line chhodo, pehle comma par kaato, aur dono hisson ko `" ".join(part.split())` se guzaaro.

## Code likho

Input padho, `load_members` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per list hai aur extra space O(n) hai.

Aam galti: Sirf file ki shuruaat theek karna. Clerk ka pehla case chal jaata hai, tum ghar chale jaate ho, aur har doosre gaon ka pehla member ab bhi gayab hai.

**Do cheezein ek jaisi dikhein par barabar na hon, to unhe `repr` se print karo.**
