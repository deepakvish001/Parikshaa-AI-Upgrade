## Samasya

**0 se n tak har number ke liye batao ki usme kitne 1 bits hain.**

```text
Input   Output
5       0 1 1 2 1 2
```

0 se 5 tak ke numbers binary me 0, 1, 10, 11, 100 aur 101 hain. Ones ginne par 0, 1, 1, 2, 1, 2 milta hai.

## Samasya samjho

- Input ek number `n` hai, aur jawab me `n + 1` values hain.
- Position `i` ki value `i` ke 1 bits ki ginti hai.
- `n` 0 ho to jawab sirf ek value 0 hai.

> **Note:** Sawaal ka asli point purana kaam dobara use karna hai. Har number ko shuru se ginna sahi hai, par wahi kaam baar baar hota hai.

## Hal tak pahuncho

### Example 1: number 13

13 binary me 1101 hai. Aakhri bit hata do to 110 milta hai, yaani 6, jisme do ones hain. Hataya hua bit 1 hai. To 13 me 2 + 1 = 3 ones hain. Isi tarah 12, yaani 1100, 6 ke do ones leta hai aur 0 jodta hai.

**Kyun ye example?** 13 aur 12 ka aadha ek hi hai, to ek rakha hua jawab do numbers ke kaam aata hai.

### Brute force

Har number ko binary me badlo aur ones gino. Yahan har number par karib 17 steps lagte hain, to pass ho jata hai, par ye `O(n log n)` hai aur pichhle jawab use nahi karta.

### Optimal

`i` ko ek bit right shift karne se sirf aakhri bit hatta hai aur chhota number bachta hai. Isliye `i` ki ginti `i >> 1` ki ginti aur `i & 1` ka jod hai. Array 1 se `n` tak bharo. Har entry par ek lookup aur ek jod, to total `O(n)`. Doosra tareeka `i & (i - 1)` hai, jo sabse neeche wala 1 bit hataata hai: tab ginti us value ki ginti plus 1 hai.

## Code likho

Input padho, `litLamps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-set-bits-of-every-numb-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ye maan lena ki har even number me ek hi 1 bit hai, jo sirf powers of two ke liye sach hai.

**Ek bit ka farak wala chhota number dhoondho aur uska jawab dobara use karo.**
