## Samasya

**Lanterns aise lagao ki har stall apni row ya apne column se roshan ho, aur total kharcha sabse kam ho.**

```text
Input   Output
2 3     7
5 0 4
3 2 9
```

3 wali lantern paanch me se chaar stalls ko roshan karti hai. Aakhri stall 9 ke upar hai, aur uski apni 4 wali lantern sasti hai. Isliye 3 + 4 = 7.

## Samasya samjho

- Roshni row aur column me boriyon ya kinaare tak jaati hai.
- Lantern roshni ko nahi rokti.
- Koi stall na ho to kharcha `0` hai.

> **Note:** Stall ki roshni un cells se aa sakti hai jo tumne abhi bhare nahi. Yahi mushkil hissa hai.

## Hal tak pahuncho

### Example 1: ek row jiska aakhri stall sasta hai

Ek row lo jiske daam 6, 5, 2 hain. Pehle stall par kuch nahi lagate aur promise karte hain ki isi row me lantern aayegi. Doosra stall theek hai, kyunki wahi promise use bhi roshan karega. Teesre stall par 2 wali lantern lagti hai, aur promise poora hota hai. Total 2 hai.

**Kyun ye example?** Isme promise khulta hai, ek aur stall ke kaam aata hai, aur band hota hai.

### Brute force

Stalls ka har set try karo. 200 stalls ke 2^200 sets hain.

### Optimal

Cell dar cell chalo. Column ko teen me se ek state chahiye: upar kuch nahi, upar lantern, ya khula promise. Current row ke bhi yahi teen hain. Stall par lantern lagao: dono lines roshan. Ya kuch mat lagao: agar dono lines me kuch nahi hai, to ek me promise kholo. Boriyon par dono lines me khula promise nahi hona chahiye, aur wo phir se shuru hoti hain. Row ke end aur maidan ke end par bhi yahi check karo.

## Code likho

Input padho, `lanternCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:spice-market-lantern-lines-run]]

Time complexity O(n · m · 3^m) hai aur extra space O(3^m) hai.

Aam galti: andhere stall ko sirf column ka intezaar karwana. Uski row se bhi baad me roshni aa sakti hai.

**Jab madad baad me do taraf se aa sakti hai, to side abhi tay karo aur promise ko state me rakho.**
