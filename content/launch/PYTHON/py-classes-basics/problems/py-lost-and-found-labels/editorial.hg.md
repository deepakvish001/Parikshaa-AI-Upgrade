## Samasya

**Class ko ek friendly text form aur ek exact text form do.**

```text
Input               Output
1 2                 water bottle x2 (room 14)
water bottle|14|2   LostItem('water bottle', 14, 2)
S 1                 [LostItem('water bottle', 14, 2)]
R 1
```

Pehli line bottle ka `str` hai aur doosri uska `repr`. Aakhri line box print karti hai, aur list hamesha apne andar ki cheezon ka `repr` dikhati hai.

## Samasya samjho

- `str` logon ke liye hai, `repr` dikhata hai ki object dobara kaise banaya ja sakta hai.
- Poora box Python khud print karta hai; tum sirf ek item ka roop tay karte ho.
- Count badal sakta hai, isliye dono forms use print ke waqt padhein.

> **Note:** label ke quotes is par depend karte hain ki uske andar kya hai.

## Hal tak pahuncho

### Example 1: apostrophe wali cap

`LostItem("meena's tiffin", 8, 1)` banao. Uski friendly line hai `meena's tiffin x1 (room 8)`. Exact line mein label ke aas paas quotes chahiye. Single quotes apostrophe par hi khatam ho jaate, isliye string ka `repr` double quotes chunta hai. `count` 3 badhne ke baad dono lines 4 dikhati hain.

**Kyun ye example?** isme dono traps hain: quotes aur badalta count.

### Brute force

Do saadhe functions bhi items format kar sakte hain, par tab `print(item)` aur `print(box)` ko unka pata nahi hota aur wo sirf type aur address dikhate.

### Optimal

Python special methods ko naam se dhundta hai. `__str__` wo text return karta hai jo `print` object ke liye dikhata hai. `__repr__` exact text return karta hai, jise `repr` aur lists apne items ke liye use karte hain. Dono string return karte hain, kuch print nahi karte. Inhe `self` se f-string mein banao, aur `{self.label!r}` likho taaki quotes Python chune.

## Code likho

Ek `LostItem` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * q) hai aur extra space O(n) hai.

Aam galti: quotes khud `'{self.label}'` likhna; tab apostrophe wala label toota hua nikalta hai.

**`__str__` padhne wale se baat karta hai, `__repr__` programmer se.**
