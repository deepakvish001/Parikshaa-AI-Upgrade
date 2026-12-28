## Samasya

**Exponentials ke weighted sum ke saare second derivatives ek point par nikaalo.**

```text
Input   Output
2       11.000000 1.000000
2 2     1.000000 9.000000
2 1     -10.873127
0 0
1 2
3 -1
1 1
-1
0.5
2
```

x = 0 par har exponential 1 hai, isliye har term apni row ke products ko weight se guna karke jodta hai, aur dono chhote tables milkar (11, 1; 1, 9) dete hain.

## Samasya samjho

- `A` ki row k term k ki hai, column i input i ka.
- Jawab mein har input ki ek row aur ek column hai, terms chahe kitne bhi hon.
- Negative weight apne term ko neeche ki taraf modta hai.

> **Note:** Table symmetric hai: dono derivatives ka kram farq nahi daalta.

## Hal tak pahuncho

### Example 1: do terms, ek negative

Rows (1, 1) aur (2, 0) lo, weights 1 aur -1, x = 0 par. Sizes 1 aur -1 hain. Pehla term (1, 1; 1, 1) deta hai, doosra -(4, 0; 0, 0). Sum hai (-3, 1; 1, 1).

**Kyun ye example?** Isse dikhta hai ki term ghata bhi sakta hai, isliye size ka square root lena safe nahi.

### Brute force

d · d entries mein se har ek ko n terms ke loop se bharo. 300 terms aur 200 inputs par ye Python mein 12 million steps hain.

### Optimal

Exponential ka har derivative row ka ek number aage laata hai, isliye term k size guna a_i guna a_j jodta hai, jahan size weight guna exponential hai. Ek matrix aur vector ke product se saare sizes ek saath nikaalo. `A` ki har row ko uske size se scale karo, phir `A` ke transpose se guna karo. Ye product inputs ke har jode ke liye terms ka sum kar deta hai.

## Code likho

Input padho, `bend_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n·d²) hai aur extra space O(n·d + d²) hai.

Aam galti: i ke poore slope ko j ke poore slope se guna karna. Pehle har term apne aap se guna hota hai, sum uske baad.

**Rows ko size se scale karo, phir transpose ke saath ek product: is tarah ka har Hessian yahi hai.**
