## Samasya

**Reply aur sahi jawabon ko saaf karo, phir ek mark bilkul same hone ka aur ek mark words common hone ka do.**

```text
Input                    Output
2                        0 0.857143
2                        1 1.000000
:a the is at             0.500000 0.928571
:The cab is at Gate-4!
:gate 4
:Your cab: gate 4.
1
:a the
:Pay Rs. 90
:pay the rs 90
```

Reply mein cab, gate aur 4 bachte hain. Doosre sahi jawab mein teeno hain aur ek word zyada, isliye 6/7 pehle wale 4/5 se bada hai.

## Samasya samjho

- Saaf karne par marks spaces bante hain, isliye `Gate-4` do words hai.
- `fillers` har sawaal mein badal sakte hain.
- Aakhri line mein saare sawaalon ke average hain.

> **Note:** Sakht mark lambe par sahi reply ke saath anyay karta hai. Naram mark doosri tarah galat hota hai: "no cab" aur "cab" mein bahut kuch common hai par matlab ulta hai. Teams dono padhti hain.

## Hal tak pahuncho

### Example 1: ek chhota reply

Reply "pay cash cash", sahi jawab "cash pay now". Common: pay ek baar, cash ek baar, isliye c = 2. Lambaiyan 3 aur 3 hain, isliye F = 4/6 = 0.667. Sakht mark 0 hai.

**Kyun ye example?** Doosre "cash" ka koi saathi nahi hai, yahi ginti aur seedhe sets ka farq hai.

### Brute force

Reply ke har word ke liye sahi jawab mein dhoondho aur ek barabar word kaat do. Ye sahi hai, par har word ke liye poora jawab chalna padta hai.

### Optimal

Dono texts mein har word gino. Common ginti chhoti gintiyon ka sum hai. P aur R ko F mein daalne par 2c / (a + b) bachta hai, ek hi division jo common word na hone par 0 hai. Sirf a + b = 0 ka alag rule chahiye. NumPy mein har text counts ki ek row hai aur `np.minimum` reply ko saare sahi jawabon se ek saath milata hai.

## Code likho

Input padho, `grade` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r (a + b)) hai aur extra space O(r v) hai.

Aam galti: Words ke sets par kaam karna. Tab ek sahi word ko kai baar bolne wala reply apni asli quality se behtar dikhta hai.

**Dono taraf ek jaisa saaf karo, repeat ke saath gino, aur sabse achha sahi jawab rakho.**
