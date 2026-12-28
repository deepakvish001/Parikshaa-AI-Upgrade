## Samasya

**Rows ko diye gaye order mein `size` ke batches mein kaato, aur ant ka chhota batch rakho ya chhodo.**

```text
Input       Output
1           3
5 2 2 1     2 4.000000 40.000000 6.000000 9.000000
1 10        2 1.500000 15.000000 7.000000 1.000000
2 20        1 4.000000 40.000000 4.000000 4.000000
3 30
4 40
5 50
7 1 9 4 6
4 2 0 1 3
```

Order 4, 2, 0, 1, 3 hai aur ek batch mein 2 rows aati hain. Isliye batches hain rows 4 aur 2, phir 0 aur 1, aur row 3 akeli bachti hai.

## Samasya samjho

- `order` mein row numbers hain, jagah nahi: row `order[0]` sabse pehle lagti hai.
- Row aur uska target har batch mein saath rehne chahiye.
- `keep_last` false ho tab bhi poora bhara aakhri batch rehta hai. Sirf chhota wala jaata hai.

> **Note:** Log chhota batch tab chhodte hain jab bahut noisy slope wala ek alag step nuksaan kare, aur tab rakhte hain jab har row dekhni ho, jaise validation mein. Agle round ka naya order chhodi hui rows ko phir mauka deta hai.

## Hal tak pahuncho

### Example 1: saat pots, shelf par teen

Order 5, 1, 6, 0, 3, 2, 4 hai aur `size` 3 hai. Starts 0, 3 aur 6 hain. Start 0 leta hai 5, 1, 6. Start 3 leta hai 0, 3, 2. Start 6 ko sirf 4 milta hai. Bachi rows chhodni hon to ant 7 - 1 = 6 hai, isliye start 6 lagta hi nahi.

**Kyun ye example?** Isse dikhta hai ki chhodne ke liye koi alag case nahi chahiye: sirf ant khisakta hai.

### Brute force

Rows ko ek-ek karke khuli shelf par rakho aur bharne par shelf band karo. Ye sahi hai, par dheeme Python mein ek-ek row copy karta hai.

### Optimal

Starts 0, `size`, `2 * size` aur aise hi aage chalo. Har start par `order` ka ek tukda kaato aur usi tukde se `x` aur `y` padho. Ant se aage jaane wala slice apne aap chhota ho jaata hai. Bachi rows chhodni hon to `n - n % size` par ruko.

## Code likho

Input padho, `kiln_loads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * d) hai aur extra space O(n * d) hai.

Aam galti: `x` ko mix karna aur `y` ko purane order mein chhod dena. Program chalta hai, loss thoda girta bhi hai, aur model bakwaas seekhta hai.

**Order ka ek hi tukda rows aur unke targets dono ke kaam aata hai.**
