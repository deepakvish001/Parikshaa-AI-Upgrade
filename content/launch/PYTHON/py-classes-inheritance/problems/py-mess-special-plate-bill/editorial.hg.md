## Samasya

**Special plate aur feast plate apni parent plate ke upar kaise banti hain?**

```text
Input         Output
2 4           ravi+! 55 0
p anu         65
f ravi 10 5   1
show 2
base 50
serve 2
specials
```

Feast plate special plate se cost maangti hai, aur wo plain plate se. To 40, phir plus 10, phir plus 5 se 55 aata hai, aur base 50 hone par 65.

## Samasya samjho

- `Plate.base` class ka hai aur kabhi bhi badal sakta hai.
- Feast plate special plate bhi hai aur plate bhi.
- `serve()` pehle se likha hai aur tumhara `cost()` bulata hai.

> **Note:** `serve()` ko `served` bhi chahiye, jo sirf parent ka `__init__` banata hai.

## Hal tak pahuncho

### Example 1: dopahar mein daam badla

Extra 3 aur sweet 2 wali feast plate lo. Cost 40 + 3 + 2 = 45 hai. Mess base ko 60 kar deta hai. Agli baar `cost()` phir chain mein upar jaata hai, 60 padhta hai aur 65 lautata hai.

**Kyun ye example?** kuch save nahi kiya tha, isliye kuch purana nahi hua.

### Brute force

Har plate ke liye list rakho aur har kind ka daam `if` se nikalo. Jawab sahi hai, par har nayi kind ke liye daam aur label wali har jagah badalni padti hai.

### Optimal

Har class sirf apna kaam karti hai. `__init__` mein `super().__init__(...)` bulao taaki parent `name` aur `served` set kare, phir `extra` ya `sweet` rakho. `cost()` `super().cost()` mein wo value jodta hai. `label()` `super().label()` mein ek nishaan jodta hai. Python method pehle child mein dhoondta hai phir parents mein, isliye `Plate` ka `serve()` child ka `cost()` bulata hai.

## Code likho

Ek `SpecialPlate` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + n) hai aur extra space O(n) hai.

Aam galti: poora daam `__init__` mein save karna; base badalne ke baad bhi purana daam rehta hai.

**Child parent mein jode, use copy na kare.**
