## Samasya

**Us program ko theek karo jise har bole ja chuke word ka score ghatana chahiye.**

```text
Input                       Output
1                           -0.250000 -2.750000 2.000000 -4.000000
4 2.00 0.50 0.25
3.000 -1.000 2.000 -4.000
4 0 1 0 0
```

Word 0 ka score 3 hai aur wo teen baar bola gaya. Wo ek baar 2 se bantta hai, 0.5 teen baar deta hai aur 0.25 ek baar: 1.5 - 1.5 - 0.25 = -0.25.

## Samasya samjho

- `push` aur `once` ko fark nahi padta ki word kitni baar bola gaya; sirf `often` ko padta hai.
- `push` kis taraf kaam karega, ye shuruaati score ke sign par hai.
- Jo word kabhi nahi bola gaya, use `once` nahi dena hai.

> **Note:** Jab saare bole gaye words alag aur positive hon, tab toota program sahi hai. Isliye jaldi wale test mein galti nahi dikhi.

## Hal tak pahuncho

### Example 1: zero se neeche ka ek word

Score -2, `push` 2, `often` 0.5, `once` 0, do baar bola gaya. Rule deta hai -2 · 2 = -4, phir -4 - 1 = -5. Toota program chalta hai -2 / 2 = -1, phir -1.5, phir -1.5 / 2 = -0.75, phir -1.25. Score -2 se badh kar -1.25 ho gaya.

**Kyun ye example?** Ek hi word dono galtiyan dikhata hai: ulti disha aur do baar laga push.

### Brute force

Har word ko bole gaye words ki poori list par chal kar gino. 40,000 words aur 100,000 bole gaye words par ye 4 billion steps hain.

### Optimal

`said` par chalne wala loop hi galat loop hai: wo word par har dohraav ke liye ek baar jaata hai. Pehle `np.bincount` se gino, `minlength` dekar, taaki kabhi na bole gaye words ko 0 mile. Phir saare words ek saath badlo: score positive ho to baanto, warna guna karo, `often` guna ginti aur `once` ghatao. Result sirf wahan lo jahan ginti 0 se upar hai.

## Code likho

Input padho, `calm_scores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + m) hai aur extra space O(n) hai.

Aam galti: Sirf sign theek karna. Tab chhote tests pass ho jaate hain, par paanch baar bola gaya word ab bhi paanch baar push hota hai.

**Pehle gino, phir har penalty utni hi baar lagao jitni uska rule kehta hai.**
