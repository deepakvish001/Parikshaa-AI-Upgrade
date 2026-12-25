## Samasya

**Layouts ke saare ordered pairs par ek layout ko doosra banane ka sabse sasta cost jodo.**

```text
Input   Output
2 3     28
5 2
```

Teen layouts ke teen pairs ko 2, 5 aur 7 chahiye. Dono orders gine jaate hain, to jawab 2 · (2 + 5 + 7) = 28 hai.

## Samasya samjho

- Price ek andar ke point ka hota hai, chatai ka nahi.
- `A` se `B` tak jaate hue ek point kai baar ghum sakta hai.
- Layouts ki ginti bahut badi hai; sirf final sum modulo `998244353` liya jaata hai.

> **Note:** Odd ginti ke cells wale aangan ka koi layout nahi hota, aur tab sum khaali hota hai.

## Hal tak pahuncho

### Example 1: 4 columns wale aangan ki ek row line

Layout A me line columns 1 aur 3 ki khadi chataiyan kaat-ti hai. Teen points par signed counts 1, 1, 2 hain. Layout B me wo columns 2 aur 4 kaat-ti hai, counts 0, -1, -1 hain. Points ko 1, 2 aur 3 turns chahiye.

**Kyun ye example?** Isse dikhta hai ki signs zaroori hain aur ek point ko ek se zyada turns lag sakte hain.

### Brute force

Saare layouts banao aur har ek se search karo. 8 by 8 cells ke bhi karib 13 million layouts hain, to ye nahi chalega.

### Optimal

Har andar ke point ko uski row line se left me kati khadi chataiyon ki signed ginti do, odd column me plus aur even me minus. Us point ka turn sirf isi ginti ko badalta hai, ek se. To wahan kam se kam `|difference|` turns chahiye. Itne kaafi bhi hain: jab tak layouts alag hain, jin points par ginti alag hai unme sabse extreme height wala ek point sahi direction me ghum sakta hai. To har point apne aap me alag hai. Profile DP `F[k][mask]` deta hai, yaani `k` rows bharne ke ways jab `mask` neeche nikla ho. Symmetry se neeche ke hisse ke `F[r - k][mask]` ways hain. Akela mask line ki saari gintiyan tay karta hai. Products ko ginti se group karo aur values ke pairs par `x · y · (b - a)` jodo, do baar.

## Code likho

Input padho, `turningCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:turmeric-yard-turning-mats-run]]

Time complexity O(r · c · S), S ≤ 1716 border states inside a row hai aur extra space O(r · S) hai.

Aam galti: do layouts ek point par alag hon to sirf ek baar price dena. Bade aangan ke beech me kai turns lagte hain.

**Jab har move ek number ko ek se badalta hai, to distance differences ka sum hai, aur saare pairs aasan ho jaate hain.**
