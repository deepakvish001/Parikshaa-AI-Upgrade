## Samasya

**Table ka size, columns ki kism aur upar ki rows kaise batayein?**

```text
Input                Output
1                    3 3
3 2                  text int float
name,marks,percent   Asha 45 90.00
Asha,45,90.0         Ravi 38 76.00
Ravi,38,76.0
Meena,41,82.5
```

Teen students aur teen headings hain, isliye size 3 3 hai. Naam words hain, marks whole numbers hain aur percent column mein point hai, aur sirf do rows print hoti hain.

## Samasya samjho

- `rows` mein heading line nahi ginte.
- Kism poore column ki hoti hai, ek value ki nahi.
- `k` table se bada ho sakta hai.

> **Note:** `80.0` decimal value hai, chahe point ke baad kuch na ho.

## Hal tak pahuncho

### Example 1: heights ki chhoti table

Columns `roll` aur `height` lo, rows `4,140.0` aur `9,142.0`, aur `k = 3`. Size 2 rows aur 2 columns hai. `roll` mein whole numbers hain, isliye wo `int` hai. `height` point ke saath likha tha, isliye pandas ne use `float` banaya. Do rows wali table se teen maangne par dono rows milti hain.

**Kyun ye example?** isme whole dikhne wala decimal column aur zyada bada `k` dono hain.

### Brute force

Text khud todo, column ki har value ko integer banane ki koshish karo, phir decimal ki, aur dono fail hon to text kaho. Pehli `k` lines print karna aasaan hai. Ye sahi hai par lamba hai, aur wahi kaam dobara karta hai jo pandas padhte waqt kar chuka hai.

### Optimal

DataFrame apna byora khud rakhta hai. `df.shape` rows aur columns ka pair hai. `df.dtypes` har column ka ek type deta hai, aur `dtype.kind` letter integers ke liye `i` aur decimals ke liye `f` hai; in tables mein baaki har column text hai. `df.head(k)` pehli `k` rows lautata hai aur chhoti table mein ant par ruk jaata hai. Values par koi loop nahi chahiye.

## Code likho

Input padho, `first_look` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * c) hai aur extra space O(n * c) hai.

Aam galti: text columns ko `object` type se compare karke dhoondhna. pandas 3 mein text columns ka type `str` hai, isliye ye match kabhi nahi hota.

**Ginne ka code likhne se pehle DataFrame se hi uske baare mein poochho.**
