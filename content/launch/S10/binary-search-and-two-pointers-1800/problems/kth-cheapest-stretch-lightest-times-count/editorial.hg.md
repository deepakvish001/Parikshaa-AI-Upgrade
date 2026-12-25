## Samasya

**Saare kaamon ke daamon me k-wa sabse chhota batao.**

```text
Input   Output
3 4     12
9 6 8
```

`9 6 8` me daam order me 6, 8, 9, 12, 12, 18 hain. Teen kaam 9 tak hain aur paanch kaam 12 tak, to chautha 12 hai.

## Samasya samjho

- Daam boriyon ki ginti guna unme sabse chhota wazan hai.
- Har tukda ginta hai, chahe do ka daam barabar ho.
- Jawab wo sabse chhota `x` hai jiske andar kam se kam `k` kaam hon.

> **Note:** Halki bori judne se lamba kaam sasta ho sakta hai. Isliye two-pointer wali ginti yahan galat hai.

## Hal tak pahuncho

### Example 1: beech me halki bori

`4 1 4` lo. Kaam `4` ka daam 4 hai, par `4 1` ka 2 aur `4 1 4` ka 3. To daam pehle girta hai, phir chadhta hai.

**Kyun ye example?** Isse dikhta hai ki window ko seedha sikoda nahi ja sakta.

### Brute force

Saare daam likho aur sort karo. 40000 boriyon me 80 crore kaam hain.

### Optimal

Stack se har kaam uski ek sabse halki bori ko do: ek taraf strictly halki, doosri taraf bhaari nahi. Bori `i` ke paas ab `a` start aur `b` end hain. Uska `L` length ka kaam `w[i]·L` ka hai, to `x` ke andar `L ≤ m = x / w[i]` chahiye. Length `m` tak wale start-end jode `T(m) − T(m−a) − T(m−b)` hain, jahan `T(m) = m(m+1)/2`, aur `m` ko pehle `a + b − 1` par rok do. `x` par binary search karo.

## Code likho

Input padho, `kthCharge` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kth-cheapest-stretch-lightest-run]]

Time complexity O(n log(n · M)), M is the largest weight hai aur extra space O(n) hai.

Aam galti: do boriyon ka minimum barabar ho to kaam do baar ginna.

**Jab value length ke saath na badhe, to minimum se gino.**
