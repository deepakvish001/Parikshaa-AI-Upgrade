## Samasya

**Har text ke liye wo gaon gino jinke pehle letters us se zyada se zyada ek jagah alag hon.**

```text
Input     Output
5 4       4
rampur    3
ramgarh   1
kampur    0
raipur
sitapur
ramp
kam
sita
zzz
```

`ramp`, `rampur` se poora milta hai. `ramgarh`, `kampur` aur `raipur` ek-ek letter me alag hain, to jawab 4.

## Samasya samjho

- Text se chhota naam kabhi fit nahi hota.
- Naam ke sirf pehle letters milaye jaate hain, baaki kuch bhi ho.
- Har gaon ek hi baar gina jaata hai.

> **Note:** Ek letter alag wale gaon ki theek ek jagah hai jahan wo text ke raaste se hatta hai.

## Hal tak pahuncho

### Example 1: teen naam aur teen letters ka text

Naam `tal`, `tel`, `bel`, text `tel`. Position 1 par `b` try karo: baaki `el` se `bel` milta hai, 1 jodo. Position 2 par `t` ke baad `a` try karo: baaki `l` se `tal`, 1 jodo. Exact raaste se `tel`, 1 jodo. Jawab 3.

**Kyun ye example?** Har gaon alag jagah par milta hai, isliye koi do baar nahi gina jaata.

### Brute force

Har text ko har naam se milao. 3000 texts aur 30000 naam ho to karib 90 crore letter checks.

### Optimal

Naam trie me rakho, har node par pass count. Text ke exact raaste par chalo. Position `i` par `t[i]` se alag har child lo aur `i` ke baad ke letters exact chalo; raasta mile to aakhri node ka count jodo. Aakhir me exact node ka count jodo.

## Code likho

Input padho, `countSmudged` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:village-name-one-smudged-lette-run]]

Time complexity O(total letters of names + q · L² · 26) hai aur extra space O(total letters) hai.

Aam galti: sahi letter ko bhi galat maan kar try karna, jisse exact matches baar-baar gine jaate hain.

**Ek galti allowed matlab ek jagah se mudna.**
