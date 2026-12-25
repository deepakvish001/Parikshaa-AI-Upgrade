## Samasya

**Har trip ke liye u par wo sabse chhota charge batao jisse battery kabhi 0 se neeche na jaye.**

```text
Input        Output
5 3          4
1 2 1 4      7
-4 3 -2 -1   0
3 5
2 5
1 1
```

3 se 5 tak ride me running totals 3, -1, -3 aur -4 hain. Sabse neecha -4 hai, to trolley ko 4 se shuru karna hoga.

## Samasya samjho

- `change[i]` pole `i` ke upar wali line ka asar hai, dono directions me same.
- Lines ka order matter karta hai, kyunki dip gains se pehle aa sakta hai.
- Jawab sabse chhote running total ka minus hai, aur kabhi 0 se kam nahi.

> **Note:** Direction matter karti hai: u se v aur v se u trips ko alag charge lag sakta hai.

## Hal tak pahuncho

### Example 1: shuru me hi dip

Teen lines ki chain neeche se upar battery ko -5, +4, -1 badalti hai. Upar jaate hue totals -5, -1, -2 hain, to zarurat 5 hai. Neeche aate hue changes -1, +4, -5 aur totals -1, 3, -2 hain, to zarurat sirf 2.

**Kyun ye example?** Wahi lines ulti chalne par alag starting charge maangti hain.

### Brute force

Har route chalo aur sabse neecha total rakho. Ek trip me 40000 lines ho sakti hain, to 30000 trips par lagbhag ek billion steps.

### Optimal

2^k lines ki chadhai ka total, lowest prefix aur highest prefix rakho. Do chadhaiyan aise judti hain: total = a + b, low = min(low_a, total_a + low_b), aur high ke liye max. u se meeting pole tak aur v se meeting pole tak chadho. v wali side neeche ki taraf chalti hai: kisi point par uska prefix, total minus upar wali chadhai ka koi prefix hota hai, to uska lowest total minus highest hai. Phir u wali side se jodo.

## Code likho

Input padho, `startCharge` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:least-starting-charge-test-tro-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: dono hisson ko chadhai maan kar jodna, jo v wali side ko galat direction me padhta hai.

**Lifting table order me judne wala koi bhi tukda utha sakti hai, aur tukda ulta karne par zarurat badal jaati hai.**
