## Samasya

**List ko bahut saare steps kaise ghumayein aur batayein ki purana pehla item kahan gaya?**

```text
Input         Output
4 3           22 3
11 22 33 44   44 2
F 1           33 1
B 2           33 44 11 22
F 7
```

Ek step aage 22 ko duty par laata hai aur 11 ko position 3 par bhejta hai. Do steps peeche 44 ko aage laate hain, aur 22 position 2 par jaata hai. Saat steps teen ke barabar hain, kyunki chaar steps ek poora chakkar hain.

## Samasya samjho

- Position `0` wala doctor duty par hai.
- `k` ko `long long` chahiye aur wo zero bhi ho sakta hai.
- Lautayi position list ke andar hoti hai.

> **Note:** poora chakkar kuch nahi badalta, isliye sirf `k % n` matter karta hai.

## Hal tak pahuncho

### Example 1: paanch doctors

1, 2, 3, 4, 5 lo aur 12 steps aage jao. 12 % 5 hai 2, to position 2 wala item pehla banta hai: 3, 4, 5, 1, 2. Doctor 1 ab position 3 par hai. Phir 1 step peeche: middle end se ek pehle hai, jisse 2, 3, 4, 5, 1 banta hai, aur doctor 3 position 1 par jaata hai.

**Kyun ye example?** ek turn remainder use karta hai, aur doosra end se ginta hai.

### Brute force

Har step mein ek doctor khiskao. `k` 10^18 tak ho to ye kabhi khatam nahi hota.

### Optimal

`s = k % n` lo. Forward turn ke liye `rotate` ka middle `begin() + s` rakho; backward ke liye `end() - s`. `rotate` purane pehle item ki nayi jagah lautata hai. Forward mein `s = 0` ho to middle first ke barabar hai, aur lautaya iterator `end()` hai, yani position `n`; 0 paane ke liye `n` se modulo lo. Backward mein `s = 0` par middle last ke barabar hai aur `begin()` lautata hai, jo sahi hai.

## Code likho

Input padho, `turnForward` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(1) hai.

Aam galti: poore chakkar wale forward turn ke baad lautayi position par bharosa karna: wo aakhri doctor ke aage point karti hai.

**Pehle chhota karo, ek baar rotate karo, aur kuch na hilne wale case ka dhyan rakho.**
