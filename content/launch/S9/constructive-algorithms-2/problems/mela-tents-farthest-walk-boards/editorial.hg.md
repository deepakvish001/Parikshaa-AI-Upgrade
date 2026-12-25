## Samasya

**Aisa tree banao jisme har tamboo ki farthest distance uske board ke barabar ho.**

```text
Input         Output
6             YES
3 2 4 3 4 3   5 6
              6 2
              2 4
              4 3
              2 1
```

Sabse bada number 4 hai, to beech ka number 2 hai. Ek 2, teen 3 aur do 4 hain. Path 4, 3, 2, 3, 4 leta hai, aur bacha 3, 2 par latakta hai.

## Samasya samjho

- Farthest distance us tamboo se sabse door wale tamboo tak naapi jaati hai.
- Sabse bada board `D` sabse lambe path ki lambai hai.
- Koi bhi sahi tree chalega.

> **Note:** `n` ya usse bada board kabhi mumkin nahi.

## Hal tak pahuncho

### Example 1: lambai 3 ka path aur ek extra tamboo

Numbers 3, 2, 2, 3, 3. Yahan `D = 3`, beech ka number 2, aur do 2 chahiye. Path 3, 2, 2, 3 leta hai. Bacha 3 number 2 wale tamboo par latakta hai, to door wale sire se 1 + 2 = 3 par hai.

**Kyun ye example?** Ye do beech wale tamboo wala case dikhata hai, jo `D` odd hone par hota hai.

### Brute force

Saare labelled trees aazmao aur har tamboo naapo. `n^(n−2)` trees hote hain, to lagbhag 8 tamboo hi chal paate hain.

### Optimal

Tree me kahin se bhi sabse door wala tamboo hamesha kisi sabse lambe path ka sira hota hai. To lambai `D` wale path par position `i` ka number `max(i, D − i)` hai. Path se bahar ka tamboo dono siron se apne jod wale tamboo se zyada door hai, isliye koi number `ceil(D/2)` se chhota nahi, beech wala number sirf ek ya do centre rakhte hain, aur har bada number kam se kam do baar aata hai (path ki do positions). Ye shartein kaafi bhi hain: path banao, phir number `v` wale har bache tamboo ko path ke number `v − 1` wale par latkao. Uska number `v` ban jaata hai, aur sabse lamba path `D` hi rehta hai.

## Code likho

Input padho, `campPaths` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mela-tents-farthest-walk-board-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: teesra beech wala tamboo maan lena, ya saare bache tamboo centre par latka dena.

**Pehle diameter bichao; har doosra board batata hai kahan latkana hai.**
