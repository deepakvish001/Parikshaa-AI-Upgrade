## Samasya

**Loss aur uske gradient ko theek karo taaki 1000 tak ke har score par wo finite aur exact hon.**

```text
Input        Output
2            0.40546511
1 2          -0.23104906 0.23104906 -0.16666667
1 0 0 0      1000.00000000
1 2          1000.00000000 -1000.00000000 1.00000000
2 1 1000 1
```

Case 2 mein scaled scores 2000 aur 1000 hain. Sahi class 1000 peeche hai, isliye loss 1000 hai: ek aam number, jabki exp(1000) float mein aata hi nahi.

## Samasya samjho

- Loss ek mean hai, isliye `inf` ya `nan` wala ek packet poora batch bigaad deta hai.
- Dono hisse, loss aur slopes, alag dhyaan maangte hain.
- Jab saara chance sahi class par ho to `u` ka slope zero hai.

> **Note:** Float lagbhag 1.8 · 10^308 tak ke numbers rakhta hai, aur exp use 709.78 par paar kar jaata hai.

## Hal tak pahuncho

### Example 1: teen numbers, haath se

Scaled scores 800, 799, 0 aur sahi class 1. 800 ghatao: 0, -1, -800. Exponentials 1, 0.367879 aur 0 hain, unka sum 1.367879. Loss log(1.367879) - (-1) = 0.313262 + 1 = 1.313262 hai.

**Kyun ye example?** Seedhe formula se ye inf / inf hota, aur ghatane ke baad ye school ka maths hai.

### Brute force

Har packet ke liye sirf scores ke differences se kaam karo, class ke saamne class. Isme K guna zyada kaam hai aur 700 se bade differences ke liye alag niyam chahiye.

### Optimal

Ek packet ke peeche chalo aur pehli tooti value dhoondo. Teen jagah hain: yakeen mein exp(u), scaled scores ka exp, aur slope mein phir exp(u). Scores se unka sabse bada ghatao, aur loss ko sum ke log mein se sahi class ka ghataya hua score nikaal kar padho, taaki 0 chance kabhi log se na mile. `u` wale dono hisse 0 ya kam ke exponents se likho.

## Code likho

Input padho, `loss_and_slopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · K) hai aur extra space O(m · K) hai.

Aam galti: Scores ko kaat dena, ya log ke andar 1e-12 jodna. `nan` chala jaata hai, par jis packet ka loss 1000 hona chahiye uska sirf 27.6 aata hai.

**Formula ko dobara likho, numbers ko kabhi nahi.**
