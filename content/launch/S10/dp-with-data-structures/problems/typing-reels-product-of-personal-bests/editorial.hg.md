## Samasya

**Saari reels ke liye personal best speeds ka product jodo.**

```text
Input   Output
3       36
2 5 2
```

Sirf 2 phir 5 wali jodi aur poori reel me do bests hain, dono 10 points ki. Baaki reels me ek hi best hai.

## Samasya samjho

- Reels rounds ki choices hain, to unki ginti `2^n − 1` hai.
- Sirf strictly zyada speed points ko multiply karti hai.
- Sum bahut bada hota hai, isliye prime se modulo lete hain.

> **Note:** Reel me round jodne ke liye sirf reel ki sabse badi speed chahiye. Baaki rounds se farak nahi padta.

## Hal tak pahuncho

### Example 1: beech wali speed ka chautha round

Maano entries `f[2] = 4` aur `f[6] = 30` hain, aur naya round 4 hai. Best 6 wali reels use le sakti hain ya nahi, to `f[6]` 60 ho jaata hai. Best 2 wali reel use naye best ki tarah le sakti hai: 4 guna 4 yaani 16. Akela round 4 deta hai. To `f[4] = 20`, aur `f[2]` 4 hi rehta hai.

**Kyun ye example?** Isme teeno groups dikhte hain: nayi speed se neeche, barabar aur upar.

### Brute force

Saari reels banao. 60000 rounds par reels itni hain ki kabhi gini hi nahi ja sakti.

### Optimal

`f[m]` un reels ke total points hain jinki sabse badi speed `m` hai. Naya round `x` teen groups badalta hai. `x` se neeche wali entries waise hi rehti hain, kyunki `x` lene wali reels `x` par chali jaati hain. `x` se upar wali double hoti hain, kyunki `x` lene se kuch nahi badalta. `f[x]` bhi isi wajah se double hota hai, aur usme `x` guna (1 plus `x` se neeche ka sum) bhi judta hai. Sorted speeds par segment tree neeche ka sum aur upar ki doubling dono O(log n) me karta hai.

## Code likho

Input padho, `totalPoints` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:typing-reels-product-of-person-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: ye bhool jaana ki naye round ke bina wali purani reels bhi ginti me rehti hain.

**Reels nahi, har state ka sum rakho, aur states ki ranges ko ek saath badlo.**
