## Samasya

**Means aur variances ki wo memory theek karo jo layer training mein banati hai aur baad mein use karti hai.**

```text
Input               Output
1                   3.0000000 5.0000000
1 2 1 0.5 0.00001   4.5000000 0.5000000
2                   1.8856160 0.0000000
4 10
8 10
7 5
```

Batch means 6 aur 10 ka aadha 3 aur 5 hai. Variance memory shuruaati 1 ka aadha plus 8 aur 0 ka aadha hai. Row 7, 5 phir memory se 4 aur 0 upar hai.

## Samasya samjho

- `m` **naye** batch ka hissa hai; purani memory `1 - m` rakhti hai.
- Ek batch ek hi baar ginta hai, usme 2 rows hon ya 1000.
- Poochhi hui rows ka average kabhi nahi liya jaata.

> **Note:** Kuch libraries purani memory ke hisse ko "momentum" kehti hain. Faisla statement ka formula karta hai, naam nahi.

## Hal tak pahuncho

### Example 1: means 10 aur 20 wale do batches

`m = 0.1` lo. Memory 0 se, phir 0.1 * 10 = 1, phir 0.9 * 1 + 0.1 * 20 = 2.9 par jaati hai. Toota program 0, phir 9, phir 0.1 * 9 + 0.9 * 20 = 18.9 par jaata hai: wo pehla batch lagbhag bhool chuka hai.

**Kyun ye example?** Do steps kaafi hain ye dekhne ke liye ki purani memory par kaunsa hissa laga hai.

### Brute force

Memory ko ek sum ki tarah likho: `k` mein se batch `i` ka hissa `m` guna `(1 - m)` hai, baad ke har batch ke liye ek baar. Isse jawab saabit hota hai aur dikhta hai ki purane batch kaise fade hote hain.

### Optimal

Pehla symptom divisor ki taraf ishaara karta hai, kyunki `m = 0.5` par dono hisse barabar hain: `np.var` `n` se divide karta hai jab tak `ddof=1` na diya jaaye. Doosra symptom hisson ki taraf: dono lines mein wo ulte lage hain. In do sudhaaron ke baad program ki aakhri line jaisi hai waisi hi sahi hai.

## Code likho

Input padho, `remember_and_use` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(all numbers) hai aur extra space O(D) hai.

Aam galti: Ek galti theek karke `m = 0.5` par test karna aur wahin ruk jaana.

**Running average ko aise hisse se jaancho jo aadha na ho, aur do rows wale batch se.**
