## Samasya

**Function galat request ko mana kaise kare, wajah bataye, aur caller ko aage chalne de?**

```text
Input   Output
10 3    left 6
1 4     refused: only 6 left
1 7     left 0
1 6
```

Pehli request ke baad 6 blankets bachte hain. Doosri 7 maangti hai, isliye `giveBlankets` kuch store hone se pehle throw karta hai, aur teesri request ke liye stock 6 hi hai.

## Samasya samjho

- 0 ya usse kam ki request invalid hai, stock kuch bhi ho.
- Stock ke barabar request theek hai aur 0 chhodti hai.

> **Note:** `throw` function ko turant chhod deta hai, isliye uske baad ki lines nahi chalti.

## Hal tak pahuncho

### Example 1: mana ki gayi request

Stock 3 aur request 8 lo. `ask` positive hai, to pehla test pass hota hai. Wo 3 se zyada hai, isliye `out_of_range` text `only 3 left` ke saath banta hai aur throw hota hai. `stock = giveBlankets(...)` wali assignment hoti hi nahi. Control `serve` ke `catch` mein pahunchta hai, jo message ke aage `refused: ` lagata hai.

**Kyun ye example?** stock bina kisi extra line ke surakshit rehta hai.

### Brute force

-1 aur -2 ko error code banao. Chalta hai, par har caller ko codes yaad rakhne padte hain, bhoola hua test -1 ko stock samajh leta hai, aur message kahin aur banana padta hai.

### Optimal

Galti ke hisaab se standard class ka object throw karo: bematlab value ke liye `invalid_argument`, aur yahan bahut badi value ke liye `out_of_range`. Dono `std::exception` se derive hote hain, isliye ek `catch (const std::exception& e)` dono sambhaal leta hai, aur `e.what()` rakha hua message deta hai. Const reference se catch karne par copy nahi banti aur object base tak kat nahi sakta.

## Code likho

Input padho, `giveBlankets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `ask >= stock` likhna, jo aakhri blanket lene wali request ko mana kar deta hai.

**Value se throw karo, const reference se catch karo.**
