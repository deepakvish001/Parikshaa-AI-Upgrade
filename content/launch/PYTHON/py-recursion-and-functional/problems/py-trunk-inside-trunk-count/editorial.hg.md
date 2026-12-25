## Samasya

**Dabbon ke andar dabbon se score, depth aur count kaise ikattha karein?**

```text
Input                Output
[ 3 [ 4 -1 ] [ ] ]   9 2 1
```

Trunk mein level 1 par 3 hai. Dabba `[ 4 -1 ]` level 2 par hai aur 8 - 2 deta hai. Khali dabbe mein koi number nahi, to wahi ek hollow dabba hai. Total 9 hai.

## Samasya samjho

- Dabba aur trunk ek hi rules par chalte hain, to ek function dono sambhal sakta hai.
- Hollow dabbon se bhara dabba bhi hollow hai, jabki wo khali nahi hai.

> **Note:** dabba hollow hai ya nahi, yeh uske saare items dekhne ke baad hi pata chalta hai.

## Hal tak pahuncho

### Example 1: dabba jisme sirf ek khali dabba hai

`[ 7 [ [ ] ] ]` lo. Trunk wali call 7 jodti hai aur beech wale dabbe ke liye level 2 par khud ko call karti hai, jo khali dabbe ke liye level 3 par khud ko call karti hai. Khali wali call ko kuch nahi milta aur wo ek hollow dabba batati hai. Beech wali ko bhi number nahi mila, to wo ek aur jodti hai. Trunk ko 7 mila. Jawab hai score 7, deepest 3, hollow 2.

**Kyun ye example?** isse dikhta hai ki andar ki calls se jawab upar kaise aata hai.

### Brute force

Brackets ko left se right flags ke stack ke saath padho, aur number aaye to har khule dabbe ko mark karo. Cost items guna level hai, yahan lagbhag das lakh steps tak, aur yeh list par nahi, text par kaam karta hai.

### Optimal

Har item ya to list hai, aur function `level + 1` ke saath khud ko call karta hai, ya number hai, aur `item * level` judta hai. Har call apna score, deepest level, hollow count aur number dikhne ka flag lautati hai. Parent inhe jodta hai. Har item ek baar dekha jaata hai, to time `O(items)` hai, aur ek saath zyada se zyada 60 calls rukti hain.

## Code likho

Input padho, `weigh` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(items) hai aur extra space O(level) hai.

Aam galti: hollow ke liye `not box` ya `score == 0` check karna; pehla khali dabbon wale dabbe chhod deta hai aur doosra `[ 5 -5 ]` ko hollow bolta hai.

**Har call wo sab lautaye jo uske parent ko chahiye.**
