## Samasya

**Records ko zyada se zyada k batches me aise kaato ki sabse bhaari load sabse chhota ho, jahan batch ka sabse bada record free hai.**

```text
Input         Output
6 2           7
4 9 3 5 8 2
```

Do batches me `4 9 3` ka load 7 hai aur `5 8 2` ka load 7. Koi aur cut chhapi hui value se chhota sabse bhaari load nahi deta.

## Samasya samjho

- Batch paas-paas ke records ki ek lagataar line hai.
- Uska load uske sum me se ek sabse bada size ghata kar milta hai.
- Ek record wale batch ka load 0 hai.

> **Note:** Free record size se chuna jaata hai, jagah se nahi.

## Hal tak pahuncho

### Example 1: ek batch banaam do

Sizes 6, 2, 9, 4 lo. Ek batch me 9 free hai aur load 12 hai. Do batches me 6 2 aur 9 4 kaato: loads 2 aur 4 hain, to jawab 4 ho jaata hai. Doosra cut, 6 2 9 aur 4, 8 aur 0 deta hai, jo kharab hai.

**Kyun ye example?** Isse dikhta hai ki cut kisi bade record ko apne batch me free hone ka mauka de sakta hai.

### Brute force

Prefixes aur batch ginti ki table se cuts ka har set try karo. 100000 records ke liye ye kisi bhi time limit se bahut bahar hai.

### Optimal

Ek limit T socho aur poochho ki kya zyada se zyada k batches kaafi hain. Ek record jodne par sum minus sabse bada, naye size aur purane sabse bade me se chhote jitna badhta hai, to load kabhi ghatta nahi. Isliye greedy sahi hai: jab tak load T tak hai batch badhao, warna naya shuru karo. T badhne par jawab sirf nahi se haan hota hai, to 0 aur total minus sabse bade ke beech T par binary search karo.

## Code likho

Input padho, `smallestHeaviest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:settlement-batches-largest-tra-run]]

Time complexity O(n log S), S is the total size hai aur extra space O(1) besides the input hai.

Aam galti: array ko sum se baantne wala usual code chipka dena. Wo free record bhool jaata hai aur bahut bada jawab deta hai.

**Jab hissa badhne par cost sirf badhta hai, to greedy bharna andaaze ko jaanch deta hai.**
