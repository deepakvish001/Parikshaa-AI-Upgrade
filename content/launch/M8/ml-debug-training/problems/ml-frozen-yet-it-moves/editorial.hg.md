## Samasya

**Training step theek karo taaki frozen layers ka weight aur velocity dono waise hi rahen aur saari free layers apne exact slopes se seekhen.**

```text
Input             Output
1                 0.00640000
1 2 2 0.1 0.5 0   0.60000000
1 1 1             1.80000000
1 1               0.11011779
1                 0.37120000
2                 1.80000000
1 0 0
1 0 1
```

Phase 2 mein doosri layer 1.8 par frozen hai. Mila hua program phase 1 ki velocity se use 1.7 par dhakel deta hai.

## Samasya samjho

- Saare phases ki velocities ek hi hain; beech mein kuch reset nahi hota.
- Frozen layer guess mein aur neeche wali layers ke slopes mein ab bhi hissa leti hai.

> **Note:** Asli optimizers bhi yahi karte hain: zero gradient wale parameter par step hota hai, bahar rakhe gaye par nahi.

## Hal tak pahuncho

### Example 1: baraf par ek weight

Weight 2 ki velocity 1, mu 0.5, decay 0.1 aur lr 0.1 hai. Zero slope par velocity 0.5 + 0.2 = 0.7 ho jaati hai aur weight 1.93. Sahi program mein wo 1 aur 2 hi rehte hain.

**Kyun ye example?** Isme dono chhupe hue dhakke ek hi hisaab mein dikhte hain.

### Brute force

Har free weight ke liye uska asar saari layers se aage le jao. Isme har weight par ek pass lagta hai.

### Optimal

Layers mein ek baar neeche utro. Har layer par uska slope nikaalo aur signal ko agli layer tak neeche do. Uske baad hi pucho ki layer frozen hai ya nahi: agar hai, to `V[l]` ya `W[l]` ko chhue bina agli layer par jao. Freeze ka matlab koi step nahi, zero slope wala step nahi.

## Code likho

Input padho, `train_step` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps · n · L · width^2) hai aur extra space O(n · L · width) hai.

Aam galti: Pehli frozen layer par loop chhod dena. Uske neeche ki layers free hain aur unhe apne slopes chahiye.

**Zero slope bhi ek step hai; frozen layer koi step nahi leti.**
