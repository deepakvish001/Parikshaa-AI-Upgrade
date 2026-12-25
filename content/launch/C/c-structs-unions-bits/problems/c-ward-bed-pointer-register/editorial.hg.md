## Samasya

**Patients ko wards ke beds mein hilate hue har ek ko turant kaise dhoondhein?**

```text
Input        Output
2 2 6        1 1 asha 0
A 7 asha 1   1 2 ravi 0
A 8 ravi 1   1 1 asha 1
N 7          2 1 asha 1
T 7 2        2 1 asha 1
F 7          1
W 1
```

Asha ward 1 bed 1 mein ek din ke saath hai. Transfer uska poora struct ward 2 bed 1 mein copy karta hai, isliye din bana rehta hai, aur ward 1 mein sirf Ravi bachta hai.

## Samasya samjho

- Bed ko apna ward aur number pata hai, jo kabhi nahi badalte.
- Patient hilta hai; bed apni jagah rehta hai.

> **Note:** same ward mein transfer se patient nahi hilna chahiye.

## Hal tak pahuncho

### Example 1: wards ke beech swap

`a` ko ward 1 aur `b` ko ward 2 mein rakho aur swap karo. Structs jagah badalte hain, isliye ward 1 ke bed 1 mein ab `b` hai. Table ko batana hoga ki `b` wahan hai; warna `b` dhoondhne par `a` wala bed dikhega.

**Kyun ye example?** pointer table wala hissa bhoolna sabse aasaan hai.

### Brute force

Id ke liye har ward ka har bed check karo. 500 beds wale 200 wards mein har command par 100000 beds, aur 40000 commands se 4 arab checks.

### Optimal

Hospital mein wards, ward mein beds aur uski ginti, bed mein patient. Doosra array har id ka `Bed *` rakhta hai, patient andar na ho to `NULL`. `admit` aur `transfer` free bed ke liye sirf ek ward chalte hain. Move `Patient` value copy karta hai, purana bed free karta hai aur pointer naye bed par set karta hai. Swap dono structs badalta hai aur phir dono pointers likhta hai.

## Code likho

Input padho, `transfer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * b) hai aur extra space O(w * b + id) hai.

Aam galti: swap ya move ke baad aisa pointer rakhna jo ab bhi purana bed dikhaye.

**Data ka ek hi maalik rakho aur har badlav ke baad uske saare pointers sahi rakho.**
