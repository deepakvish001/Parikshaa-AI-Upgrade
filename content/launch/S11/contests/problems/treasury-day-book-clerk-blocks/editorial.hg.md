## Samasya

**Dinon ko k blocks me aise baanto ki blocks ke andar jod T wale stretches sabse kam hon.**

```text
Input       Output
4 2 0       2
3 -3 3 -3
```

Chaar dinon ka koi bhi ek cut blocks ke andar jod 0 wale do stretches chhodta hai, isliye best cut se kam jawab nahi ho sakta.

## Samasya samjho

- Stretch tabhi ginta hai jab wo poora ek block ke andar ho.
- Running totals `p` se `l` se `r` tak ka jod `p_r - p_(l-1)` hai.
- `T` negative ya zero ho sakta hai, isliye jodi ka kram mayne rakhta hai.

> **Note:** Numbers negative ho sakte hain, to running totals upar neeche jaate hain aur two pointer ginti nahi chalti.

## Hal tak pahuncho

### Example 1: ek cut jo lamba zero stretch tod deta hai

Din 2, -2, 5 lo, T = 0 aur do clerks. Sirf pehle do din bad stretch hain. Din 1 ke baad kaatne se wo alag ho jaate hain, to jawab 0 hai.

**Kyun ye example?** Isse dikhta hai ki cut tabhi madad karta hai jab wo bad stretches ke beech pade.

### Brute force

Har block ka cost gino aur har prefix aur layer ke liye har cut aazmao. 20000 dinon par ye arabon steps hain.

### Optimal

Block ka cost uski window ke andar running totals ki un jodiyon ki ginti hai jisme baad wala minus pehle wala `T` ho. Jodiyan ginne wala cost, jisme har jodi ka daam negative nahi, aakhri block ki best shuruaat ko sirf daayein khiskata hai. Isliye har layer ko end par divide and conquer se hal karo. Ek window aur uske totals ki count table rakho. Daayein jodne par `p - T` dekho, baayein jodne par `p + T`. Recursion ke ek level me window ke sire O(n) kadam chalte hain.

## Code likho

Input padho, `fewestInquiries` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:treasury-day-book-clerk-blocks-run]]

Time complexity O(k·n·log n) hai aur extra space O(n) hai.

Aam galti: window ke dono siron par `p - T` lagana, jo sirf `T` zero hone par sahi hai.

**Jod wali shart jodi wali shart banti hai, aur jodi wale cost best cut ko monotone rakhte hain.**
