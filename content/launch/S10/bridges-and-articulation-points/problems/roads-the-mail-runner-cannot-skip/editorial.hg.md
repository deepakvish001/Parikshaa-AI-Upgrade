## Samasya

**Wo sadkein chalne ke order me batao jo s se t ke har route ko leni padti hain.**

```text
Input     Output
6 6 1 6   3
1 2       1 5 6
2 3
3 4
4 2
4 5
5 6
```

Gaon 1 se nikalne ka akela raasta sadak 1 hai, aur gaon 6 tak gaon 4, 5 aur 6 se hokar hi jaate hain. Loop 2, 3, 4 ke andar hamesha do raaste milte hain.

## Samasya samjho

- Zaroori sadak wo hai jise band karne par `s` se `t` tak koi route nahi bachta.
- Ek hi jodi gaon ke beech do sadkein ek doosre ko bachati hain.
- `-1` ka matlab route hi nahi, jabki `0` ka matlab route hain par koi sadak majboori nahi.

> **Note:** Jo sadak map ko todti hai wo hamesha zaroori nahi hoti. Wo aise dead end par ja sakti hai jahan Hemraj ko jaana hi nahi.

## Hal tak pahuncho

### Example 1: raaste me ek loop aur ek side sadak

Sadkein 1-2, 2-3, 3-1, 3-4, 4-5 aur ek side sadak 2-6 lo, s = 1 aur t = 5. Map todne wali sadkein 3-4, 4-5 aur 2-6 hain. Sirf pehli do 1 aur 5 ke beech aati hain, to jawab me do sadkein hain, pehle 3-4 phir 4-5.

**Kyun ye example?** Side sadak map todti hai par raaste me nahi, isliye dikhta hai ki t tak ka path kyun zaroori hai.

### Brute force

Ek route nikaalo, phir uski har sadak band karke dobara search karo. Route me 60000 sadkein ho sakti hain, to billions of steps lagte hain.

### Optimal

`s` se depth first search karo aur har gaon ko visit time do. Uska low wo sabse pehla visit time hai jahan uska subtree pahunch sakta hai, aane wali sadak ko chhodkar. `t` tak ke tree path ke bahar ki koi sadak zaroori nahi ho sakti, kyunki path khud us se bachta hai. Tree sadak p se neeche v tak theek tab zaroori hai jab `low[v] > tin[p]`. `t` se `s` tak chalo, aisi sadkein jama karo aur list ulti karo. Explicit stack use karo, kyunki search 60000 gehri ho sakti hai.

## Code likho

Input padho, `mustCross` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:roads-the-mail-runner-cannot-s-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: parent sadak ke bajaye parent gaon skip karna. Tab doubled sadak ek akeli sadak lagti hai.

**Do jagahon ke beech ke bridges unke beech ke ek tree path wale bridges hain.**
