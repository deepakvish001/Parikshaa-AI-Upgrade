## Samasya

**Ek function total, sabse accha profit aur uska din ek saath kaise bataye?**

```text
Input          Output
2              90 50 3
4              -16 -2 2
30 -10 50 20
3
-5 -2 -9
```

30 -10 50 20 ka total 90 hai aur 50 din 3 par hai. -5 -2 -9 ka total -16 hai aur sabse bada number -2 din 2 par.

## Samasya samjho

- Teeno result variables `main` ke hain; function ko unke address milte hain.
- Har call ko teeno set karne hain, kyunki unme pichhle record ke jawab pade hain.
- `total` `long long` hai, kyunki kai bade profits `int` mein nahi aate.

> **Note:** barabar best dino mein sabse baad wala bataya jaata hai.

## Hal tak pahuncho

### Example 1: tie wala ghaata

-6 -2 -2 lo. `*total` 0, `*best` -6 aur `*bestDay` 1 rakho. Din 2 bada hai, to best -2 din 2 par. Din 3 barabar hai, aur `>=` din ko 3 kar deta hai. Total -10 par khatam hota hai.

**Kyun ye example?** isme negative shuruaati value aur tie ka niyam dono ek saath chahiye.

### Brute force

Teen alag functions sum, maximum aur din return kar sakte hain. Wo record par teen baar chalte hain aur ek hi loop dohraate hain. Har result ke liye global variable bhi chal jaata, par tab caller ye nahi chun sakta ki jawab kahan jaayein.

### Optimal

Function ko har result ke liye ek address do. Pehle `*total` ko zero karo aur `profit[0]` ko din 1 ka best maano. Phir dino par ek baar chalo aur har profit `*total` mein jodo. Jab profit `*best` ke barabar ya bada ho, to use aur uska din store karo. Kaam dino ki ginti ke hisaab se hai, aur results ke alawa bas ek loop counter lagta hai.

## Code likho

Input padho, `weekReport` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total n) hai aur extra space O(1) hai.

Aam galti: `*best` ko 0 se shuru karna, jisse har din ghaata hone par aisa profit dikhta hai jo hua hi nahi.

**Har jawab ke liye ek pointer, aur har jawab use karne se pehle set karo.**
