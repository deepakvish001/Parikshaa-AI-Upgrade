## Samasya

**Har pipe ke liye `k` metre ke andar wale wo pairs gino jinka raasta usse guzarta hai.**

```text
Input   Output
4 5     2 2 1
1 2 2
2 3 3
2 4 4
```

Chaar pairs 5 metre ke andar hain. Pair 1-3 do pipes use karta hai, to dono use ginti hain. Pipes 1 se 2 aur 2 se 3 ko 2 milta hai, aur pipe 2 se 4 ko 1.

## Samasya samjho

- Pairs unordered hain, aur har dose apne siron ke beech ke iklaute raaste par jaati hai.
- `k` ke barabar distance bhi ginti hai.
- Output input wale pipe order me hi hai.

> **Note:** Ek pipe ka count `n` se bahut bada ho sakta hai, karodon tak.

## Hal tak pahuncho

### Example 1: 1, 2 aur 3 metre ke arms wala centre

Junction 1 ke padosi 2, 3, 4 hain, 1, 2 aur 3 metre par, aur `k = 4`. 4 ke andar teeno pipes wale pairs, 2-3 (3 m) aur 2-4 (4 m) aate hain; 3-4 5 m hai. To 2 wali pipe ko 3 pairs, 3 wali ko 2 aur 4 wali ko 2 milte hain.

**Kyun ye example?** Ek hi pair do pipes me judta hai, har arm par ek.

### Brute force

Har junction se tree ghoomo aur counts ko upar bhejo. 40000 junctions par ye 1.6 billion steps hain.

### Optimal

Har raaste par ek sabse upar wala centroid hota hai, aur wahan wo do arms hai. Centroid se `d` door wale junction ke partners doosri branches ke junctions ya khud centroid hain, `k - d` ke andar. Poore hisse ki distances sorted rakho aur har branch ki bhi: partners pehle count minus doosra count. Har partner wala raasta junction se centroid tak upar jaata hai, to branch ke leaves se upar ki taraf partner numbers jodte jao, aur har pipe ko neeche ka total do. Pair ka doosra aadha doosra junction jodta hai.

## Code likho

Input padho, `pipe_loads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:short-deliveries-crossing-each-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: poori branch ke bajaay sirf junction ko ghatana, jisse wo raaste ginte hain jo centroid tak pahunchte hi nahi.

**Har sire ke partners gino, phir subtree sum unhe edges par rakh de.**
