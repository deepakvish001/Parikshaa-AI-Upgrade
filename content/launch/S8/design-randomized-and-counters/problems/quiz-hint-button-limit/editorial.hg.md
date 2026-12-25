## Samasya

**Har player ko kisi bhi `window` seconds me zyada se zyada `k` hints do.**

```text
Input    Output
2 10 5   1
7 1      1
7 3      0
7 5      1
4 5      1
7 11
```

10 seconds me 2 hints ke saath player 7 ko second 1 aur 3 par hint milta hai, 5 par mana, aur 11 par phir milta hai. Player 4 ka hisaab alag hai.

## Samasya samjho

- Sirf diye gaye hints gine jaate hain, saare taps nahi.
- Second `s` ka hint tab tak gina jaata hai jab `t - window < s`.
- Har player ki ginti alag hai.

> **Note:** Times ghatte nahi, to jo hint purana ho gaya wo purana hi rahega.

## Hal tak pahuncho

### Example 1: 3 seconds me ek hint

Player 6 seconds 1, 2, 4 aur 5 par tap karta hai, k = 1 aur window = 3. Second 1 par 1. Second 2 par 0. Second 4 par second 1 wala hint theek 3 seconds purana hai, to 1. Second 5 par 0.

**Kyun ye example?** Isme ek hint theek kinare par hatta hai aur do baar mana hota hai.

### Brute force

Saare hints ki ek list rakho aur har tap par us player ke recent hints gino. 50000 taps me ye ek billion se zyada checks hai.

### Optimal

Agle faisle ke liye sirf us ek player ke recent hint times chahiye. Har player ki ek queue rakho jo map se milti hai. Times kram me aate hain, to sabse purana hamesha front par hota hai. Tap par purane times pop karo, phir queue ki length dekho. k se kam ho to abhi ka time push karo aur 1 lautao, warna 0. Har time ek baar push aur zyada se zyada ek baar pop hota hai.

## Code likho

Ek `HintLimit` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:quiz-hint-button-limit-run]]

Time complexity O(1) amortised per tap hai aur extra space O(q) hai.

Aam galti: mana hue tap ka time bhi store karna. Tab lagataar tap karne wala player hamesha block rahega.

**Rate limit matlab har user ke accepted times ki queue.**
