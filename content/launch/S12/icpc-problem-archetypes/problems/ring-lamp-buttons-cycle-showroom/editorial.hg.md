## Samasya

**Lamps ki ring band karne wale sabse kam buttons dhoondo, ya batao ki namumkin hai.**

```text
Input    Output
6 2      2
110110
```

Button 0 aur 3 ek ek jalti jodi dhakte hain, to 2 presses kaam karte hain. 2 ki koi ek khidki chaaron jalte lamps nahi dhakti.

## Samasya samjho

- Har button 0 ya 1 baar dabta hai, ise `x[i]` kaho.
- Lamp `i` ko buttons `i-k+1` se `i` dhakte hain.
- Ring ka matlab hai saare index modulo `n` hain.

> **Note:** Difference lene se ek shart kho jati hai, isliye end me ek asli lamp check karna padta hai.

## Hal tak pahuncho

### Example 1: teen lamps ki ring

3 lamps lo, `k = 2`, lamps 101. Difference se ek cycle banta hai. Button 0 ko 0 rakhne wala set lamp 0 ko galat chhodta hai, to ulta set lete hain; uska kharch 1 hai, kyunki akela button 2 lamps 2 aur 0 flip karta hai.

**Kyun ye example?** Ye wo case dikhata hai jahan sasta bit allowed nahi aur cycle palatna padta hai.

### Brute force

Buttons ke saare `2^n` sets aazmao. `n = 200000` par ye kisi bhi computer ke bas ka nahi.

### Optimal

Lamps `i` aur `i-1` ki shartein xor karo: `x[i] ^ x[i-k] = s[i] ^ s[i-1]`. `k` ka step buttons ko `g = gcd(n, k)` cycles me baantta hai, har me `n/g`. Har cycle ka pehla button 0 rakho aur uspar chalo; band na ho to -1. Har cycle ka kharch uske ones ya zeros hain. Lamp 0 ko har cycle ke `k/g` buttons dhakte hain, to cycle palatne se lamp 0 tabhi badalta hai jab `k/g` odd ho. Lamp 0 galat ho to sabse kam extra kharch wala cycle palto, ya `k/g` even ho to -1.

## Code likho

Input padho, `fewestPresses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ring-lamp-buttons-cycle-showro-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: lamp 0 check kiye bina har cycle ka sasta side chunna.

**Difference lo to check ke liye ek asli equation bacha kar rakho.**
