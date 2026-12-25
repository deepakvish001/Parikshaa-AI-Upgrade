## Samasya

**Cable log ke wo runs gino jo saare modules jodein aur do power rails de sakein.**

```text
Input   Output
3 4     3
1 2
1 2
2 3
1 3
```

Cables 1-2, 1-2, 2-3 aur 1-3 hain, to module 3 cable 3 se hi aata hai. Jis run me cable 4, cable 3 aur ek 1-2 cable ho usme teen ka loop hai.

## Samasya samjho

- Run log ka lagataar hissa hota hai, to beech ka koi cable chhod nahi sakte.
- Niyam 2 tabhi toot-ta hai jab run me odd lambai ka loop ho.
- Runs ki ginti lagbhag 8·10^8 ho sakti hai.

> **Note:** Cables jodne se modules kabhi alag nahi hote aur odd loop kabhi hat-ta nahi.

## Hal tak pahuncho

### Example 1: do modules aur ek repeat cable

2 modules aur teen cables lo, sab 1-2. Har ek 6 runs dono modules jodta hai aur usme odd loop nahi. Jawab 6 hai.

**Kyun ye example?** Wahi cable dobara lagna even loop hai, to nuksaan nahi.

### Brute force

Har run banakar search karne me lagbhag m^3 steps, aur har start ko union-find se badhane me bhi m^2.

### Optimal

Fixed l ke liye c pehla r ho jahan saare modules jud jaayein, aur b pehla r jahan odd loop bane. Achche r c se b−1 tak hain. l badhne par c aur b kabhi ghatte nahi, kyunki sabse purana cable hatane se sirf connections aur loops kam hote hain. To inhe divide and conquer se nikaalo: beech wale start ko scan karke solve karo, phir dono taraf chhote ranges par recurse karo. Union-find cables delete nahi kar sakta, par apne aakhri unions undo kar sakta hai, aur recursion ko bas yahi chahiye. Har node me parent ke hisaab se rail rakho, size se jodo, aur path compression mat lagao.

## Code likho

Input padho, `countRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:probe-cable-runs-two-power-rai-run]]

Time complexity O(m log m log n) hai aur extra space O(n + m) hai.

Aam galti: two pointers lagana, jise delete chahiye, ya undo ke saath path compression rakhna.

**Do monotone sire, ek union-find jo peeche ja sake.**
