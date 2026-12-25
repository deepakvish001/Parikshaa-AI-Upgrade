## Samasya

**Saare dino ke liye ek cooking count `x` chuno jisse chulha, kam plates aur bachi plates ka kharch sabse kam ho.**

```text
Input    Output
3 1      4 132
4 10 3
10 6 3
20 5 4
```

`x = 3` par cost 146, 4 par 132 aur 5 par 133, to 4 sabse neeche hai.

## Samasya samjho

- `s[i]` din `i` par har bina plate wale student ke liye dena padta hai.
- `w[i]` us din har bachi plate ke liye.
- `r · x · x` ek hi baar lagta hai, har din nahi.

> **Note:** Best `x` student counts me se hi ho, ye zaroori nahi, kyunki chulhe ka charge har plate ke saath badhta hai.

## Hal tak pahuncho

### Example 1: do din aur mehenga chulha

`r = 1` lo, ek din 6 students, `s = 9`, `w = 1`, aur ek din 2 students, `s = 9`, `w = 1`. 2 se 3 par cost `5 + 1 - 9 = -3` badalti hai. 3 se 4 par `7 + 1 - 9 = -1`. 4 se 5 par `9 + 1 - 9 = 1`. To 4 best hai.

**Kyun ye example?** Jawab 4 koi student count nahi hai, wo 2 aur 6 ke beech hai.

### Brute force

Sabse bade `d` tak har `x` ki poori cost nikaalo. Ye das lakh values guna 40000 din hai.

### Optimal

`x` se `x + 1` ka badlav dekho: chulha `r(2x+1)` jodta hai, `d <= x` wala har din `w` jodta hai, aur `d > x` wala har din `s` bachata hai. `x` badhne par pehla hissa badhta hai aur din bachane se jodne wale bante hain, to badlav kabhi nahi ghatta. Aise function ko convex kehte hain: girta hai, flat reh sakta hai, phir badhta hai. Pehla `x` binary search karo jiska badlav kam se kam 0 ho, lagbhag 20 steps aur har step me ek pass.

## Code likho

Input padho, `bestPlates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-mess-plates-cheapest-cou-run]]

Time complexity O(n log D) hai aur extra space O(n) hai.

Aam galti: `> 0` likhna, jo flat bottom ka aakhri point deta hai, ya sirf student counts ko candidate maanna.

**Convex function me value nahi, step ka sign search karo.**
