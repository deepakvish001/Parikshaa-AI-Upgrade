## Samasya

**Area n aur poori sides wale har alag rectangle ki fence jodo.**

```text
Input   Output
30      144
```

Area 30 se chaar khet bante hain: 1×30, 2×15, 3×10 aur 5×6. Unki fence 62, 34, 26 aur 22 hai, jo jodne par 144 hoti hai.

## Samasya samjho

- Khet ki sides wo do number hain jinka guna `n` hai.
- Khet aur wahi khet ghuma hua, ek hi baar ginte hain.
- Square khet, jaise 6×6, ek khet hai jiski do sides barabar hain.

> **Note:** Total 2^31 se bada ho sakta hai, isliye 64-bit integer me rakho.

## Hal tak pahuncho

### Example 1: ek area jo square number hai

Area 16 lo. Khet hain 1×16, 2×8 aur 4×4. Unki fence 34, 20 aur 16 hai, to total 70. 16 ke divisors ka sum 31 hai, aur uska double sirf 62 hai, kyunki 4 ek baar gina gaya par square me 4 wali do sides hain.

**Kyun ye example?** Ye wahi ek case dikhata hai jahan total seedha divisors ke sum ka double nahi hota.

### Brute force

1 se n tak har number ko chhoti side maankar try karo. n 10^12 ke paas ho to ye bahut slow hai.

### Optimal

Maano `a` chhoti side hai aur `b = n / a` lambi. Tab `a * a <= a * b = n`, yaani chhoti side `n` ke square root se upar kabhi nahi. Har khet ki theek ek chhoti side hai, to jab tak `a * a <= n` tab tak `a` chalane se har khet ek baar milta hai. `a`, `n` ko divide kare to `2 * (a + n / a)` jodo. Square ke liye ye `4 * a` deta hai, jo sahi hai.

## Code likho

Input padho, `totalFence` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-farm-plots-total-fence-run]]

Time complexity O(sqrt n) hai aur extra space O(1) hai.

Aam galti: har divisor ek baar jodkar sum ko double kar dena. Isse square khet ki ek side chhoot jaati hai.

**Square root tak ka ek loop har divisor jodi ko ek baar dekh leta hai.**
