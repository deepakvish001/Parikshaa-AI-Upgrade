## Samasya

**Unit cables wala tree banao jiske leaves lighthouses 1 se k hon aur distances theek table jaisi, ya batao ki koi nahi hai.**

```text
Input   Output
3       YES
0 3 3   5
3 0 2   1 4
3 2 0   4 5
        5 2
        5 3
```

Lighthouse 1 se 2 aur 3 tak ke raaste 3 lambe hain aur `(3 + 3 − 2) / 2 = 2` cables saajhe karte hain. To towers 4 aur 5 common hain aur dono raaste tower 5 par alag hote hain.

## Samasya samjho

- `d[i][j]` cables ginta hai, inner towers nahi.
- Coast lighthouses theek wahi towers hain jin par ek cable hai.
- `N` me coast lighthouses aur inner towers dono shaamil hain.

> **Note:** Table kai chupe tareekon se galat ho sakti hai: aadha step, lighthouse 1 par hi fork, ek lighthouse doosre ke raaste par, ya table me door koi ek kharab pair.

## Hal tak pahuncho

### Example 1: do forks

Lighthouse 1 se lighthouses 2, 3, 4 ki distances 3, 4, 4 lo, aur `d[2][3] = d[2][4] = 3`, `d[3][4] = 2`. Lighthouse 2 se raasta 1, 5, 6, 2 banta hai. Lighthouse 3 usse `(3 + 4 − 3) / 2 = 2` cables saajha karta hai, to 6, 7, 3 ugta hai. Lighthouse 4 ka 2 wale raaste se 2 aur 3 wale se 3 saajha hai, to wo 3 ke raaste par chalkar tower 7 se alag hota hai.

**Kyun ye example?** Naye lighthouse ko us purane raaste par chalna hai jo uske saath sabse door tak rehta hai.

### Brute force

Lighthouse 1 se har raaste ke har step ka point banao, jo points saajhe hone chahiye unhe jodo, aur har lighthouse se search karke tree check karo. Sahi hai, par aakhri search bahut kaam dohrati hai.

### Optimal

Tree ko lighthouse 1 par root karo. Lighthouse `x` depth `d[1][x]` par hai. Do root raaste `g = (d[1][x] + d[1][y] − d[x][y]) / 2` cables tak saath rehte hain. To `g` poora number ho, `g ≥ 1`, aur `g` dono depths se chhota. Lighthouses ek ek jodo: sabse bade `g` wale raaste ke pehle `g` cables lo, phir depth tak naye towers banao. Tree majboori se tay hai, to bas check karo: har pair ke do raaste position `g` par same aur `g + 1` par alag hon. Har pair par sirf do lookup.

## Code likho

Input padho, `coastNetwork` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coast-hop-table-rebuild-cable-run]]

Time complexity O(k^2 + k · D) hai aur extra space O(k · D) hai.

Aam galti: saare pairs check kiye bina construction par bharosa karna.

**Teen distances batati hain raaste kahan alag hote hain; jo majboori hai wo banao, phir verify karo.**
