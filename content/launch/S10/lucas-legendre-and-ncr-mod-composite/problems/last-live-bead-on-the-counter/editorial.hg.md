## Samasya

**Base b me C(n, k) ke aakhir ke zeros gino aur unse pehle wala digit batao.**

```text
Input   Output
12 3    0 10
5 2     1 4
48 1    0 7
7 1
```

48, 12 ka 4 guna hai, to base 12 me wo digits 4 aur 0 se likha jaata hai. Yaani ek zero aur digit 4.

## Samasya samjho

- `b` saare sawaalon ke liye ek base hai aur usme koi prime kai baar ho sakta hai.
- `z` poore `b` ke factors ginta hai, uske primes ke nahi.
- `d` kabhi 0 nahi hota, aur 9 se bada ho tab bhi decimal me print hota hai.

> **Note:** n 10^18 tak hai, to number ko likhna kabhi mumkin nahi.

## Hal tak pahuncho

### Example 1: ek base jisme prime dobara aata hai

Base 12 aur number 72 = 8 · 9 lo. Prime 2 teen baar hai aur 12 ko do chahiye, to 1 zero ban sakta hai. Prime 3 do baar hai, to wo 2 zeros deta hai. Chhota 1 hai. 72 / 12 = 6, to jawab 1 6 hai.

**Kyun ye example?** Dono primes alag ginti ke zeros dete hain, aur bache hisse me dono abhi bhi hain.

### Brute force

C(n, k) exact banao aur jab tak divide ho, 12 se divide karo. Sabse bade size par number me karib 10^17 digits hote hain, isliye ye sirf bahut chhote n par chalta hai.

### Optimal

b ko prime powers q = p^a me todo. C(n, k) me p ki ginti v, n! ki ginti minus k! aur (n-k)! ki ginti hai. Baaki factors ka product modulo q har q numbers par dohrata hai, isliye q size ki prefix table aur n, n/p, n/p² par ek loop se mil jaata hai. Zeros sabse chhota v // a hai. Modulo q, b^z se divide kiya number unit · p^(v − a·z) aur (b/q)^z ke inverse ka product hai. Chinese remainder theorem inhe jod kar d deta hai.

## Code likho

Input padho, `lastBeads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:last-live-bead-on-the-counter-run]]

Time complexity O(b + t · w · log n), w is the number of different primes of b hai aur extra space O(b) hai.

Aam galti: sirf p ki powers hatana aur bhool jaana ki b^z me doosre primes bhi hain, jo modulo q remainder badalte hain.

**Har prime gino, poora base hatao, phir remainders jodo.**
