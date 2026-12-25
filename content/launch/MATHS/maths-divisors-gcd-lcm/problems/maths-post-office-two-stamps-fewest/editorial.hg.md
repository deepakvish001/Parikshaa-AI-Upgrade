## Samasya

**`a` aur `b` paise ke tickets se theek `c` paise sabse kam tickets me banao.**

```text
Input       Output
1           20
21 13 300
```

5 × 21 + 15 × 13 = 300, yaani 20 ticket, aur yahi ek tareeka hai.

## Samasya samjho

- Dono ginti zero ya zyada hain; ticket kabhi wapas nahi liye jaate.
- Parcels bahut hain, to har ek ka jawab thode steps me chahiye.
- `c` 10^12 tak hai, to ek ek ticket ginna bahut slow hai.

> **Note:** Maano `g = gcd(a, b)`. Dono ticket ka har jod `g` ka multiple hai, to `g` se `c` divide hona zaroori hai. Zaroori hai, par kaafi nahi: 3 aur 5 se 4 nahi banta.

## Hal tak pahuncho

### Example 1: 7 aur 3 ke ticket

24 paise ke liye, 7 ke x ticket tab chalte hain jab 24 - 7x, 3 se divide ho. Ye x = 0 aur x = 3 par hota hai. x = 0 par 8 ticket lagte hain. x = 3 par 3 + 1 = 4 ticket.

**Kyun ye example?** Bade ticket ki sahi ginti 3 ke antar par aati hai, yaani 3/g. Sabse badi wali jeetti hai.

### Brute force

Ek ticket ki har ginti aazmao. Ek parcel par 10^12 koshish tak, bahut slow.

### Optimal

Bade ticket ko `a` kaho. Extended Euclid aisa `s` deta hai ki `s·a ≡ g (mod b)`, to ek sahi ginti `x = (c/g)·s mod (b/g)` hai. Saari sahi ginti `b/g` ke antar par hain. Har aisa step `a/g` chhote ticket ke badle `b/g` bade ticket deta hai, aur `b/g ≤ a/g` hai, to total kabhi badhta nahi. Isliye `a·x ≤ c` wale sabse bade `x` par jaao. Sabse chhoti bhi badi ho to -1. Sirf remainders ko multiply karo, taaki product 64 bit me rahe.

## Code likho

Input padho, `fewestStamps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-post-office-two-stamps-f-run]]

Time complexity O(log(min(a, b))) per parcel hai aur extra space O(1) hai.

Aam galti: ek saath `c / a` bade ticket le lena aur bacha hua na bane to haar maan lena.

**gcd batata hai kaunse jod bante hain, aur extended Euclid batata hai solutions kahan hain.**
