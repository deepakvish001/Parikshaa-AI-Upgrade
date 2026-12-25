## Samasya

**n heights ke wo kram gino jinme har poore badhte tukde ka size allowed ho.**

```text
Input   Output
4 1     5
2
```

4 haathi aur sirf size 2: pehli jodi 6 tareekon se chuno aur sorted line wala ek hata do: 5.

## Samasya samjho

- Tukda maximal hai: wo sirf giraawat ya ant par khatam hota hai.
- Saari heights alag hain, to sirf kram matter karta hai.
- Ginti modulo 998244353 li jaati hai.

> **Note:** Tukda theek size s ka hai, ye kehne ke liye uske aas-paas giraawat chahiye, aur wahi seedhi ginti mushkil banati hai.

## Hal tak pahuncho

### Example 1: gayab giraawat ko ulatna

3 haathi, sirf sizes 1 aur 2: majboor blocks me size 3 ka tukda 1+1+1, 1+2, 2+1 ya 3 ho sakta hai. Block sizes 1, 2 aur 3 ke weights 1, 0 aur -1 dete hain 1 + 0 + 0 - 1 = 0, to wo gina nahi jaata.

**Kyun ye example?** Mana size wale tukde ki saari cuttings ka jod zero hona chahiye.

### Brute force

Har kram banao. 12 haathiyon ke aas-paas ye namumkin ho jaata hai.

### Optimal

Har block ko badhta hua majboor karo aur blocks ke beech koi rule mat rakho: tareeke bas har block ki heights ka binomial chunaav hain. Jis kram ke asli tukdon ke size r1, r2, ... hain, wo har tukde ki har cutting se gina jaata hai. Block weights w aise chuno ki size s ki saari cuttings ka jod allowed ke liye 1 aur baaki ke liye 0 ho. Series me ye W/(1-W) = S hai, to W = S/(1+S), jo `w[s] = allowed[s] - sum of allowed[j]·w[s-j]` se milta hai. Phir aakhri block jodo: factorials se divide karo to har nayi lambai ek jod hai. Kul O(n²).

## Code likho

Input padho, `countLineups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:elephant-lines-allowed-rising-run]]

Time complexity O(n²) hai aur extra space O(n) hai.

Aam galti: allowed sizes ko hi block weights maan lena, jisse wo lines gin jaati hain jahan do blocks jud jaate hain.

**Dheele blocks gino, phir aise weights chuno jo theek wahi tukde bachayein jo chahiye.**
