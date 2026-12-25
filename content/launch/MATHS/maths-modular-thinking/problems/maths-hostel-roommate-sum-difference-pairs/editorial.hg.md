## Samasya

**Aise pairs gino jinka sum `k` se aur difference `m` se divisible ho.**

```text
Input          Output
6 5 2          3
1 9 4 11 3 7
```

Sample 1 me pairs (1, 9), (9, 11) aur (3, 7) dono niyam paas karte hain. Baaki pairs kam se kam ek me fail hote hain, to jawab 3 hai.

## Samasya samjho

- Pair unordered hai: (1, 9) aur (9, 1) ek hi pair hai.
- Do students ke barabar roll numbers bhi pair banate hain agar dono niyam sach hon.
- Difference kisi bhi order me le sakte ho, kyunki `-x`, `m` se tabhi divisible hai jab `x` ho.

> **Note:** Remainder `x mod d` wo hai jo `d` ke saare poore groups nikaalne ke baad bachta hai; yahan ye hamesha `0` se `d - 1` tak hai.

## Hal tak pahuncho

### Example 1: ek saath do niyam

`k = 3`, `m = 2` aur rolls 1, 5, 4 lo. Roll 1 remainders (2, 1) maangta hai, koi nahi milta. Roll 5 (1, 1) maangta hai aur roll 1 milta hai. Roll 4 (2, 0) maangta hai, koi nahi, kyunki roll 5 odd hai. Jawab 1 pair.

**Kyun ye example?** Roll 4 aur roll 5 sum niyam paas karte hain par difference niyam nahi.

### Brute force

Saare pairs check karo. 100000 students me karib 5 billion pairs hain, jo bahut slow hai.

### Optimal

Agar `a + b = k · t` hai, to `k` se divide karne par `b` wahi remainder deta hai jo `-a` deta hai. Agar `a - b = m · s` hai, to `a` aur `b` ka `m` se remainder same hai. Dono me ulta bhi sach hai. Isliye `a` ka partner poori tarah key `((-a) mod k, a mod m)` se tay hota hai. List par chalo, us key wale pehle students ki ginti jodo, phir apni key `(a mod k, a mod m)` store karo.

## Code likho

Input padho, `countRoomPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-hostel-roommate-sum-diff-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: partner remainder ko `k - a mod k` likhna. `k` ke multiple ke liye ye `k` deta hai, aur kisi student ka ye remainder nahi hota.

**Partner par do remainder niyam mil kar ek joint key banate hain.**
