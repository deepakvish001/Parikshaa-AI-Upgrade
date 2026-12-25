## Samasya

**Kaunse chaar functions, sabka naam `bill`, chaar tarah ki sale ka daam nikaalte hain?**

```text
Input   Output
3       24
N 2     15
P 3 5   50
K A     89
```

`bill(2)` matlab do notebooks, 24. `bill(3, 5)` mein do arguments hain, to 5 rupaye wali teen cheezein, 15. `bill('A')` mein `char` hai, to pack, 50. Total 89.

## Samasya samjho

- Line ka pehla letter sirf program ko batata hai ki kis type ke arguments padhne hain.
- Chaaron ka return type `int` hai; overloads sirf return type se alag nahi ho sakte.

> **Note:** program asli `char` aur asli `double` pass karta hai, isliye wo versions hone hi chahiye.

## Hal tak pahuncho

### Example 1: chart paper aur ek pack

`M 0.75` lo: argument `double` hai, to metre wala version chalta hai, aur 10 guna 0.75 hai 7.5, upar round karke 8. `K B` lo: argument `char` hai, to pack wala version chalta hai aur 90 deta hai. Total 98.

**Kyun ye example?** do alag types ek hi naam ke do alag functions tak le jaate hain.

### Brute force

`billBooks` aur `billPack` jaise chaar naam bana lo. Amount sahi aate hain, par har caller ko yaad rakhna padta hai ki kis data ke saath kaunsa naam hai, jabki types ye pehle hi bata dete hain.

### Optimal

C++ mein parameter list alag ho to kai functions ek naam rakh sakte hain. Har call par compiler arguments dekh kar sabse accha match leta hai: exact type sabse upar, phir `char` se `int` jaisa promotion, phir baaki conversions. To har list ke liye ek function likho. Chart paper ke daam 2.5 ke multiple hain, jo `double` mein exact rehte hain, isliye `ceil` safe hai.

## Code likho

Input padho, `bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `char` wala version chhod dena. Program phir bhi compile hota hai, kyunki `char` `int` ban jaata hai, aur pack `'A'` 65 notebooks ke daam par bikta hai.

**Overloads mein argument ke types tay karte hain ki kaunsa function chalega.**
