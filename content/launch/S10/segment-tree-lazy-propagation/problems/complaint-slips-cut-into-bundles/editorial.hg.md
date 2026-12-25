## Samasya

**Dher ko zyada se zyada `L` slips ke bundles me kaato aur points minus kharcha sabse bada karo.**

```text
Input         Output
6 4 1         3
1 2 1 1 3 2
```

Cut `1 2 | 1 | 1 3 2` 2, 1 aur 3 points kamata hai aur 3 kharch karta hai, to total 3 hai.

## Samasya samjho

- Meter bundle me tabhi score karta hai jab wahan uski ek hi slip ho.
- Bundle me `L` se zyada slips kabhi nahi.
- Kharcha zyada ho to jawab negative ho sakta hai.

> **Note:** Aakhri bundle uske start se tay hota hai, to dp aakhri `L` starts par dekhta hai.

## Hal tak pahuncho

### Example 1: ek meter teen baar

Meter 5 ki slips jagah 1, 3 aur 6 par hain. Jab jagah 6 aati hai, jagah 3 ke baad shuru hone wale bundles ko point milta hai. Jagah 1 ke baad par 3 ke baad nahi shuru hone walon me is meter ki ek slip thi, ab do hain, to unka point jaata hai. Pehle shuru hone walon me do thi, wo zero hi rehte hain.

**Kyun ye example?** Isse dikhta hai ki sirf do ranges ke starts kyun badalte hain.

### Brute force

Har end ke liye har start try karo aur meters gino. 40000 slips par ye karib 800 million steps hai.

### Optimal

Har start `j` ke liye `dp[j] + points of slips j+1..i` rakho. Start `i-1` par `dp[i-1]` daalo. Phir meter `m` ki slip `i`, `m` ki pichhli jagah se `i-1` tak ke starts me 1 jodti hai, aur usse pehle wali jagah se pichhli jagah minus ek tak ke starts se 1 ghatati hai. `dp[i]` aakhri `L` starts ka maximum minus `F` hai. Lazy segment tree dono O(log n) me karta hai.

## Code likho

Input padho, `bestScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:complaint-slips-cut-into-bundl-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: pichhli jagah se pehle ke saare starts se 1 ghatana, jo meter ko baar-baar saza deta hai.

**Jab score kisi count par ho, to dekho kaun se starts naye count par pahunchte hain.**
