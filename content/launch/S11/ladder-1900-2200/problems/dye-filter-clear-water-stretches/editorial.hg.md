## Samasya

**Boondon ke wo hisse gino jinke baad paani me koi bhi dye nahi bachta.**

```text
Input       Output
5 2         3
2 3
1 1 2 2 2
```

Boond 1 se 2 me dye 1 ki do boondein hain, aur uske filter ko 2 chahiye. Boond 3 se 5 me dye 2 ki teen boondein hain, aur uske filter ko 3 chahiye. Dono milkar bhi paani saaf chhodte hain, to jawab 3 hai.

## Samasya samjho

- Dye `c` apni har `m_c`-vi boond par paani se nikal jaata hai.
- Hissa clear hai jab har dye usme `m_c` ke multiple baar aaye.
- Jo dye hisse me hai hi nahi wo bhi theek hai, kyunki 0 multiple hota hai.

> **Note:** Jawab lagbhag 5 billion tak ja sakta hai, isliye 64-bit integer me rakho.

## Hal tak pahuncho

### Example 1: ek dye, filter 3

Boondein 1 1 1 1 lo aur filter 3. 0 se 4 boondon ke baad counts modulo 3 hain 0 1 2 0 1. Value 0 do baar aayi aur value 1 bhi do baar, to 2 pairs hain: boond 1 se 3 aur boond 2 se 4.

**Kyun ye example?** Ek hi dye ho to haalat ek number hai, isliye pairing aankhon se dikh jaati hai.

### Brute force

Har boond se shuru karke aage chalo aur gino ki kitne dye gande hain. Ye O(n^2) hai, 100000 boondon par lagbhag 5 billion steps.

### Optimal

Prefix ke baad ki haalat ko counts modulo `m_c` ki list maano. Hissa theek tab clear hai jab usse pehle aur baad ki haalat barabar ho. To barabar haalat ke pairs ginne hain. Har prefix ke liye 1000 numbers ki list bahut bhari hai. Har dye ko ek random weight do aur sirf weight guna count ka jod rakho. Ek boond ek weight jodti hai, aur count `m_c` par pahunche to wo weight `m_c` baar ghata do. Jodon ko sort karo, ya map lo, aur barabar pairs gino.

## Code likho

Input padho, `clearStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dye-filter-clear-water-stretch-run]]

Time complexity O(n + k) hai aur extra space O(n + k) hai.

Aam galti: weights 1, 2, 3 jaise lena. Tab alag haalat aksar ek hi jod de deti hain.

**Barabar prefix haalat matlab saaf hissa, aur random weights badi haalat ko ek number bana dete hain.**
