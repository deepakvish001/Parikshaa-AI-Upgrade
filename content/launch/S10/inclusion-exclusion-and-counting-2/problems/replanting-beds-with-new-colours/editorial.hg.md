## Samasya

**Wo rang plans gino jisme har kyaari ko apne liye naya rang mile.**

```text
Input     Output
4         3
1 1 2 3
1 2 2 3
```

Purane rang 1, 1, 2, 3 aur gamle 1, 2, 2, 3 hain. 3 plans hain: 2 2 3 1, 2 3 1 2 aur 3 2 1 2.

## Samasya samjho

- Ek rang ke gamle ek jaise hain.
- Kyaari buri hai agar use purana rang mile.
- Is saal ke rangon ki ginti pichhle saal se alag ho sakti hai.

> **Note:** Saare rang alag hon aur dono saal same hon, to ye derangements ki ginti hai.

## Hal tak pahuncho

### Example 1: do rang, do do kyaariyan

Kyaariyon me 1 1 2 2 tha aur gamle 1 1 2 2 hain. Rang 1 wali dono kyaariyon ko rang 2 milna hi hai, to theek ek plan: 2 2 1 1.

**Kyun ye example?** Isse dikhta hai ki repeat hone wale rang ginti ko 4 ke derangements se bahut kam kar dete hain.

### Brute force

Gamlon ke saare n! orders try karo aur repeats hatao. n = 10 ke aas paas ye fail hai.

### Optimal

Thodi der ke liye saare gamle alag maano. Buri kyaariyon ke set par inclusion-exclusion deta hai: (-1)^j · R(j) · (n - j)! ka sum, jahan R(j) j kyaariyan chun kar har ek ko uske purane rang ka alag gamla dene ke tareeke hain. Alag rang ki kyaariyan aur gamle independent hain, to R rangon ke polynomials ka product hai jinke terms C(a, j) · C(b, j) · j! hain. Inhe guna karna kul O(n^2) hai, kyunki degrees ka jod zyada se zyada n hai. Ant me har gamla rang ke b! se divide karo, kyunki plan me ye matter nahi karta ki rang ka kaunsa gamla kahan hai.

## Code likho

Input padho, `countReplantings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:replanting-beds-with-new-colou-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: gamlon ki jagah purane rangon ki ginti se divide karna.

**Pehle alag alag cheezon ki tarah gino, phir copies divide karo.**
