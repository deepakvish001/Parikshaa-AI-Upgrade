## Samasya

**Dino ki har window me alag tickets ke wo groups gino jinme padosiyon ka difference zyada se zyada `g` ho.**

```text
Input        Output
5 3 2        3
4 9 6 11 1   2
1 5          2
1 2
2 4
```

Din 1 se 5 me sorted tickets 1 4 6 9 11 ke gaps 3, 2, 3, 2 hain. `g = 2` me 3 wale gaps list ko 3 batches me kaatte hain.

## Samasya samjho

- Repeat hua ticket ek hi baar likha jaata hai.
- `g` fixed hai, par window har report me badalti hai.
- 40000 tak reports hain, to koi report poori window nahi padh sakti.

> **Note:** Har batch me exactly ek sabse bada ticket hota hai, to unhe hi gino.

## Hal tak pahuncho

### Example 1: do tickets ke beech ek ticket

`g = 3` aur din 2, 8, 5 lo: din 1 se 2 me tickets 2 aur 8 hain, do batches. Din 3 par 5 aata hai, jo dono se 3 ke andar hai, to din 1 se 3 ek batch hai, aur din 2 se 3 (8 aur 5) bhi ek batch hai.

**Kyun ye example?** Isse dikhta hai ki naya ticket purane tickets ka status har left end ke liye khatam kar sakta hai.

### Brute force

Har window ke tickets sort karke bade gaps gino. Cost `q · n log n` hai, karib `10^10` steps.

### Optimal

`r` fix karo. Ticket `v` apne batch ka sabse bada tab hai jab `l` `v` ke last din tak ho aur `(v, v+g]` ke har ticket ke last din se zyada ho. Ye `l` ka ek interval hai; use Fenwick tree me jodo. Jab din `r` par `u` aata hai, `[u-g, u)` ke har ticket ki limit `r` ho jaati hai, to uska interval gayab. Jinke paas abhi interval hai unhe ordered set me rakho: har ek jitni baar aaya utni hi baar nikal sakta hai. `u` ki apni limit last dino ke max segment tree se milti hai.

## Code likho

Input padho, `countBatches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ticket-batches-in-a-day-window-run]]

Time complexity O((n + q) log V) hai aur extra space O(V + n + q) hai.

Aam galti: purana interval hataye bina ticket ka naya interval jodna.

**Har group ka ek representative gino, aur dekho kin left ends par wo bachta hai.**
