## Samasya

**Utne hi total `s` wali ek recipe chuno jiska saari recipes se kul antar sabse kam ho.**

```text
Input    Output
3 3 10   12
6 2 2
5 4 1
2 2 6
```

Medians 5, 2 aur 2 ka jod 9 hai. Ek kam gram 1 ka padta hai, to 12.

## Samasya samjho

- Shikayat har kind ke alag jod me toot jaati hai.
- Kinds ke beech ek hi rishta hai: unke grams ka jod `s` hona chahiye.
- Har jod convex hai: median se jitna door, har gram utna mehnga.

> **Note:** Total ki shart na hoti to jawab har kind ka median hota.

## Hal tak pahuncho

### Example 1: medians kam pad jaate hain

Teen buyers apne-apne ek kind ke poore 9 gram chahte hain. Har median 0 hai, to 9 gram kam hain. 0 gram par kisi kind ka ek aur gram do na chahne wale buyers ko door aur ek chahne wale ko paas karta hai, to 1 ka padta hai. Teeno kinds is keemat par 9 gram dete hain, aur 9 lagte hain. Shikayat 18 plus 9, yani 27.

**Kyun ye example?** Yahan medians jar ke roop me bekaar hain, aur poora total theek karne wale step se aata hai.

### Brute force

`s` jod wali saari recipes try karo. `s` 10^9 tak aur bahut kinds ho to ye namumkin hai.

### Optimal

Har kind ke median se shuru karo. Jod `s` se kam ho to grams badhane hain. Ek kind me rank `j` aur `j+1` ki values ke beech ka gram `2j + 2 − n` ka padta hai, kyunki `j + 1` buyers door hote hain aur baaki paas. Ye keemat kind par nirbhar nahi aur `j` ke saath badhti hai. To ek-ek rank lo: is rank par saare kinds ki jagah jodo, zaroorat bhar use karo, aur agli rank par jao. Jod `s` se zyada ho to yahi neeche ki taraf keemat `n − 2j` ke saath karo.

## Code likho

Input padho, `bestBlend` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-honey-blend-for-every-buye-run]]

Time complexity O(n · k · log n) hai aur extra space O(n · k) hai.

Aam galti: poori kami ek hi kind ko de dena. Har kind ke paas thode hi saste gram hote hain.

**Convex kharche aur ek saanjha total ho to sabse saste steps pehle khareedo.**
