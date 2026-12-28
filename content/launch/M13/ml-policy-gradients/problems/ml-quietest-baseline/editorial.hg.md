## Samasya

**Wo ek number dhoondo jise saare points se ghatane par ek akela lesson sabse kam uchhle, aur batao ki isse kitna fayda hua.**

```text
Input   Output
1       7.00000000 24.50000000 0.00000000
1 2
1
0 0
10 4
```

Par score ke bina dono lessons ulti taraf jaate hain aur V 24.5 hai. Par 7 par points 3 aur -3 ho jaate hain, dono lessons ek jaise hain, aur V 0 hai.

## Samasya samjho

- Saare marks ke liye ek hi par score hai; har mark ka alag nahi chun sakte.
- Shares dono means ke andar hain, aur share 0 bhi ho sakta hai.
- Ek hi throw ho to seekhne ko kuch nahi, isliye teeno numbers 0 hain.

> **Note:** Mean lesson nahi badalta, kyunki chances ka sum hamesha 1 hai: ek throw jo paata hai, baaki wahi khote hain.

## Hal tak pahuncho

### Example 1: do throws, ek kam hone wala

Chances 0.8 aur 0.2, points 1 aur 6. Squared sizes 2 · 0.04 = 0.08 aur 2 · 0.64 = 1.28 hain. Weights 0.8 · 0.08 = 0.064 aur 0.2 · 1.28 = 0.256. Par score (0.064 · 1 + 0.256 · 6) / 0.32 = 5 hai, jabki seedha mean 2 hai.

**Kyun ye example?** Isse dikhta hai ki par score kam hone wale throw ke points ke paas baithta hai, kyunki uske lessons sabse bade hain.

### Brute force

Saare `m · k` lessons unki `k` entries ke saath banao aur kai par scores ke liye V nikalo. Har par score par `m · k · k` kaam hai: yahan 3 million.

### Optimal

Lesson ki row (chuna hua minus chance) guna bache hue points hai. Points ke bina uska squared size `q` = (1 - p) ka square plus baaki chances ke squares hai. Isliye V, `q` guna (r - b) ke square ka mean hai, minus ek number jisme `b` nahi. Slope tab zero hai jab `b`, `r · q` ka mean bhaag `q` ka mean ho. Ek mark ka mean lesson `w · p · (r - average)` hai; uske squares jodo.

## Code likho

Input padho, `quietest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m k) hai aur extra space O(m k) hai.

Aam galti: Points ka seedha mean le lena. Wo achha par score hai, par sabse chhote V ke liye weights `q` chahiye.

**Points ko is hisaab se tolo ki har throw kitni zor se sikhata hai.**
