## Samasya

**Modulo `m` ke primitive roots gino aur `x` par ya uske baad pehla, ghoom kar, dhoondo.**

```text
Input   Output
5       2 3
7 1     -1
8 3     2 2
9 6     2 7
10 4    1 1
2 1
```

`m = 7` me 3 ki powers 3, 2, 6, 4, 5, 1 hain, yaani use wala har locker. 2 ki powers sirf 2, 4, 1 hain. Full keys 3 aur 5 hain.

## Samasya samjho

- Locker use me tab hai jab uske number ka `m` se koi common factor na ho; aise `phi(m)` lockers hain, Euler ka totient.
- Full key ka order `phi(m)` hai, uski powers itne steps ke baad hi dohrati hain.
- `-1` ka matlab hai koi key full ho hi nahi sakti.

> **Note:** `m` 10^9 tak hai, to kisi key ko powers likh kar jaanchna mumkin nahi.

## Hal tak pahuncho

### Example 1: ek even modulus jo chalta hai

`m = 18` lo. Ye 9 ka dugna hai, to keys hain. Use wale lockers 1, 5, 7, 11, 13, 17 hain, yaani chhe. Key full tab hai jab `g^2` aur `g^3` 1 na hon, kyunki 6 ke primes 2 aur 3 hain. Key 5 paas hoti hai, aur 11 bhi. Aisi `phi(6) = 2` keys hain.

**Kyun ye example?** Isme ek even modulus ki key dikhti hai, jo sirf primes wala niyam chhod deta hai.

### Brute force

Har key ki powers likho aur use wale lockers ke set se milao. Ek case me lagbhag `m^2` kaam hai.

### Optimal

`m` se coprime remainders cyclic group tabhi banate hain jab `m` 2, 4, `p^e` ya `2p^e` ho, `p` odd prime. `n` size ke cyclic group ke `phi(n)` generators hote hain, to ginti `phi(phi(m))` hai. Unit `g` ka order `n` ko divide karta hai. Agar wo `n` se chhota hai to `n` ke kisi prime `q` ke liye `n / q` ko divide karta hai, to `g^(n/q) = 1`. Isse kuch hi powers wala test milta hai. Full keys baar baar aati hain, to `x`, `x + 1` try karna jaldi khatam hota hai. `m - 1` ke baad 1 par jao.

## Code likho

Input padho, `rotaKey` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-hostel-rota-full-circle-run]]

Time complexity O(t · (√m + k log m)), k is the number of keys tried hai aur extra space O(1) hai.

Aam galti: common factor wala check bhool jaana. `m` ke saath factor wale number ki powers kabhi 1 nahi hoti, to wo power test galat paas kar leta hai.

**Order poora tabhi hai jab usme se koi prime nikala na ja sake.**
