## Samasya

**Records ko zyada se zyada k batches me aise kaato ki sabse bhaari load sabse chhota ho, jahan batch ke do sabse bade records free hain.**

```text
Input         Output
6 2           3
4 9 3 5 8 2
```

Do batches me `4 9 3` ka load 3 hai aur `5 8 2` ka load 2, to sabse bhaari 3 hai. Koi aur cut isse behtar nahi.

## Samasya samjho

- Batch paas-paas ke records ki ek lagataar line hai.
- Uska load uske sum me se do sabse bade sizes ghata kar milta hai.
- Ek ya do records wale batch ka load 0 hai.

> **Note:** Free records size se chune jaate hain, jagah se nahi.

## Hal tak pahuncho

### Example 1: ek batch banaam do

Sizes 6, 2, 9, 4, 8, 7 lo. Ek batch me 9 aur 8 free hain aur load 19 hai. Do batches me 6 2 9 aur 4 8 7 kaato: loads 2 aur 4 hain, to jawab 4 ho jaata hai. Doosra cut, 6 2 9 4 aur 8 7, 8 aur 0 deta hai, jo kharab hai.

**Kyun ye example?** Isse dikhta hai ki cut se zyada bade records free ja sakte hain.

### Brute force

Prefixes aur batch ginti ki table se cuts ka har set try karo. 100000 records ke liye ye kisi bhi time limit se bahut bahar hai.

### Optimal

Ek limit T socho aur poochho ki kya zyada se zyada k batches kaafi hain. x size ka record jodne par sum x se badhta hai aur do sabse badon ka jod zyada se zyada x se, to load kabhi ghatta nahi. Isliye greedy sahi hai: jab tak load T tak hai batch badhao, warna naya shuru karo. T badhne par jawab sirf nahi se haan hota hai, to 0 aur total minus do sabse bade ke beech T par binary search karo.

## Code likho

Input padho, `smallestHeaviest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:settlement-batches-largest-tra-run]]

Time complexity O(n log S), S is the total size hai aur extra space O(1) besides the input hai.

Aam galti: array ko sum se baantne wala usual code chipka dena. Wo free records bhool jaata hai aur bahut bada jawab deta hai. Doosri galti sirf ek record free karna hai.

**Jab hissa badhne par cost sirf badhta hai, to greedy bharna andaaze ko jaanch deta hai.**
