## Samasya

**Wo sabse lamba clip nikaalo jisme har maujood letter kam se kam `k` baar ho, aur wo kahan se shuru hai.**

```text
Input       Output
9 2         5 5
aabxbbbbb
```

Letter `x` string ko `aab` aur `bbbbb` me kaatta hai. `bbbbb` lambai 5 ke saath fair hai. `aab` me `aa` hai, jo chhota hai.

## Samasya samjho

- Niyam clip ke andar ki ginti par hai, poori string par nahi.
- `k` se chhota fair clip ho hi nahi sakta.
- Start 1 se gina jaata hai, aur `0 0` matlab koi nahi.

> **Note:** Clip lamba karne se wo fair ya unfair dono ho sakta hai, to seedhi sliding window ke paas left end khiskaane ka saaf niyam nahi hota.

## Hal tak pahuncho

### Example 1: ek string jise do baar kaatna padta hai

`ccdcxdd` lo, `k` 2. Ginti c 3, d 3, x 1 hai, to `x` par kaato: `ccdc` aur `dd`. `ccdc` me d ek baar hai, to phir kaato: `cc` aur `c`. Ab `cc` aur `dd` dono fair hain, aur `cc` pehle shuru hota hai.

**Kyun ye example?** d poori string me kaafi hai par ek tukde me durlabh. Aur ant me barabari bhi aati hai.

### Brute force

Har start se har end tak badhao aur gino ki kitne letters abhi `k` se kam hain. 100000 balls par ye lagbhag 5 arab kadam hain.

### Optimal

Agar kisi tukde me koi letter `k` se kam baar hai, to uske andar ka koi fair clip use nahi le sakta, kyunki clip me copies aur kam hongi. To wahan kaato aur har hisse ko alag dekho. Jis hisse me koi durlabh letter nahi, wo khud fair hai aur uske andar sabse lamba wahi hai. Har level hisson se 26 me se kam se kam ek letter hata deta hai, to level 26 tak hi hain aur har ek O(n) ka. Tukde baayein se daayein dekhe jaate hain, isliye naya best tabhi rakho jab strictly lamba ho.

## Code likho

Input padho, `longestClip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-commentary-tape-no-rar-run]]

Time complexity O(26 · n) hai aur extra space O(26 · 26) hai.

Aam galti: poori string ki ginti se ek baar kaatna aur tukdon par bharosa kar lena.

**Jo jawab me kabhi nahi aa sakta wo deewar hai: wahan kaato aur har kamra alag hal karo.**
