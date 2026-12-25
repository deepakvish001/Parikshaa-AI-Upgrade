## Samasya

**s se k sections door wale stations do, jab pehla section s ke parent ko jaata hai.**

```text
Input                                 Output
15                                    12 13 14 15
1 2 3 4 5 6 7 8 9 10 11 12 13 14 15
4 5
```

Sample 1 me trolley 4 se 2 aur 1 par jaati hai, phir neeche 3 par. 4 sections ke baad 6 ya 7 par, aur 5 ke baad 12, 13, 14 ya 15 par. Station 5 wali bhai branch bahut pehle mil jaati hai.

## Samasya samjho

- Pehli chaal hamesha upar ki hai.
- Koi section do baar nahi, to trolley `s` par wapas nahi aati.
- Isliye `s` ke neeche wala station kabhi nahi mil sakta.

> **Note:** Agar `s` junction hai to parent nahi hai aur har `k` ke liye jawab `-1` hai.

## Hal tak pahuncho

### Example 1: bhai wali branch

`1 2 3 4 5 6 7`, s = 2, k = 2 lo. Pehla section 1 par le jaata hai. Doosra 1 se 3 par; 2 par wapas jaana mana hai. Stations 4 aur 5, 2 ke paas hain par uske neeche, to nahi ginte. Jawab 3.

**Kyun ye example?** Aam distance wali list me wo stations bhi aa jaate jo `s` ke neeche hain, jo yahan galat hai.

### Brute force

Har station test karo: chadhkar dekho ki `s` uske upar nahi, phir sections gino. Lambi line me karib 10^8 steps.

### Optimal

Parent aur child links banao. Sabse pehle `s` ko used mark karo, aur pehle group me sirf uska parent rakho, ek section ho chuka. Phir `k - 1` round aur group dar group failo. `s` marked hai, to band hisse me failaav ghus hi nahi sakta. Aakhri group sort karke jawab hai. O(n) aur sort.

## Code likho

Input padho, `upFirst` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stations-reached-only-by-going-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `s` se distance `k` par sab kuch list karna, jisme neeche ki band line bhi aa jaati hai.

**Ek disha band karni ho to shuru se pehle uska darwaza mark kar do.**
