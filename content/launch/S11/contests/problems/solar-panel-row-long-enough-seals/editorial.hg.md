## Samasya

**Aise panel orders gino jinke joints par kam se kam K units sealant lage.**

```text
Input   Output
3 3     4
1 3 2
```

Sample 2 me unchai 3, 1, 3, 3 hain. Chhota panel end par ho to joints 3, 3, 1 hain. Aisa 12 orders me hota hai.

## Samasya samjho

- Joint ki cost chhoti unchai hai.
- Same unchai wale panels bhi alag hain, to orders panels se gine jaate hain.
- Ek panel ho to koi joint nahi.

> **Note:** Orders 70! tak ho sakte hain, to unhe groups me hi gin sakte hain.

## Hal tak pahuncho

### Example 1: do barabar lambe panels aur ek chhota

Unchai 5, 5, 2. Pehla 5 rakho: ek block. Doosra 5 ya to naya block banata hai, ya end par chipak kar 5 jodta hai. Phir 2 aata hai, sabse chhota: do blocks ho to unhe jod kar 4 add karta hai. Kul 7 ka matlab hai dono lambe panel padosi hain aur chhota end par hai.

**Kyun ye example?** Isme teeno tarah ke moves aate hain.

### Brute force

Har order banao aur joints jodo. Lagbhag 11 panels ke baad ye mumkin nahi rehta.

### Optimal

Unchai ko bade se chhote sort karo. `ways[j][s]` rakho: `j` blocks aur kul `s` banane ke tareeke. Naya panel sabse chhota hai, to jo bhi joint banata hai uski cost uski apni unchai hai. Wo `j + 1` gaps me naya block bana sakta hai, `2j` ends me se kisi par chipak sakta hai, ya `j - 1` padosi block pairs me se ek ko jod sakta hai. Aakhir me ek hi block bachta hai; saare `s ≥ K` ke tareeke jodo.

## Code likho

Input padho, `countRows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:solar-panel-row-long-enough-se-run]]

Time complexity O(n^3 · H) hai aur extra space O(n^2 · H) hai.

Aam galti: chhote se bade kram me daalna, jab joint ki cost abhi pata nahi hoti.

**Agar pair ki cost chhoti value hai, to ghatte kram me daalo.**
