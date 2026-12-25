## Samasya

**`serve` naam ke functions mein se har call kise chunta hai, aur unhe kaise likhein ki sahi baithe?**

```text
Input      Output
4          8 8
1 7        70
2 7        3
5 C        12
9 poha 3
```

Pehle call ko badalne wala variable milta hai, to wo 8 ho jaata hai. Doosre ko const milta hai aur wo sirf dekhta hai: 70. C letter 3 hai, aur 3 baar parosa poha 12 ginta hai.

## Samasya samjho

- Compiler program chalne se pehle arguments ke types se chunta hai.
- Exact type promotion se behtar hai, aur promotion conversion se.
- Namespace pehle tay hota hai, `::` se pehle likhe naam se.

> **Note:** `v + 0` jaisa temporary `int&` se kabhi nahi judta.

## Hal tak pahuncho

### Example 1: letter aur number

Maan lo `char c = 'B'`. Call `mess::serve(c)` `serve(char)` se exact milta hai aur 2 deta hai. `mess::serve(c + 1)` alag hai: `int` jodne se letter number 67 ban jaata hai, ek temporary `int`. Use bina conversion sirf `const int&` leta hai, to result 670 hai.

**Kyun ye example?** ek jodi hui ginti call ko doosre function par bhej deti hai.

### Brute force

Har case ko alag naam do, jaise `serveToken` aur `serveDal`. Har request par wahi ek step, par tab ye jaancha hi nahi jaata ki tumhe pata hai kaunsa overload jeetta hai.

### Optimal

Har parameter type ka ek function likho. Saade `int` variable ke liye dono reference versions exact hain, aur bina `const` wala chuna jaata hai. Const variable ya temporary sirf `const int&` mein baithta hai. `short` promote hokar `int` banta hai, jo `char` ya `double` mein conversion se behtar hai. Default missing argument bharta hai, to `serve(s)` matlab `serve(s, 1)`.

## Code likho

Input padho, `serve` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `char` wala version chhod dena. Program phir bhi compile hota hai, kyunki `char` promote hokar `int` banta hai, aur har letter chupchaap apne code ka das guna deta hai.

**Poochho argument ka asli type kya hai aur use badal sakte hain ya nahi; wahi call tay karta hai.**
