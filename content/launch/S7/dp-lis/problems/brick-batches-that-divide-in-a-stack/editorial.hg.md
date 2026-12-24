## Samasya

**Aise batch chuno jinke sizes line me lag sakein taaki har ek agle ko divide kare, sabse bade total ke saath.**

```text
Input        Output
5            15
3 10 6 5 3
```

3, 3 aur 6 saath me 12 eentein dete hain. 5 aur 10 saath me 15, jo bada hai. Dono ko mila nahi sakte.

## Samasya samjho

- Input ka kram matter nahi karta.
- Barabar batch saare liye ja sakte hain.
- Score eenton ka total hai, batch ki ginti nahi.

> **Note:** Akela batch bhi sahi pallet hai.

## Hal tak pahuncho

### Example 1: chhoti copies aur ek bada batch

2, 4, 4, 9 lo. Value 2 ka total 2. Value 4 do baar hai aur 2 ke baad aata hai, to 2 + 8 = 10. Value 9 akela 9 deta hai. Jawab 10.

**Kyun ye example?** Sabse bada akela batch 9, chhote batchon ki chain se haar jaata hai.

### Brute force

Batch ka har set try karo aur sort karke divisibility check karo. Har batch par sets dugne hote hain.

### Optimal

Sort ke baad chain me bas padosi pair ko divide karna hai. Sizes chhote hain, to har size ke liye ek number rakho: us pallet ka best total jiska sabse bada batch us size ka hai. Sizes upar ki taraf lo, size guna count jodo, phir ye total har multiple ko do. Saare multiples milkar karib V log V steps lete hain.

## Code likho

Input padho, `mostBricks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:brick-batches-that-divide-in-a-run]]

Time complexity O(n + V log V), V is the largest size hai aur extra space O(V) hai.

Aam galti: batch ke har pair ko milaana, jo yahan 10 billion checks hain.

**Values chhoti hon to pairs ke bajay multiples par chalo.**
