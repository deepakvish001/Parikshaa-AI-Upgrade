## Samasya

**Har tower ko height dene ke wo tareeke gino jinme padosi towers ka farak kam se kam d aur zyada se zyada e ho.**

```text
Input   Output
3 1 2   8
1 3
2 4
1 2
```

d = 1 aur e = 2 ke saath, tower 2 ki heights 2, 3 aur 4 me se har ek ke pehle 2 sahi heights hain. Phir tower 3 ki dono heights 2 + 2 tareeke jodti hain, to kul 8 hote hain.

## Samasya samjho

- Ek tareeka matlab har tower ki ek height, uski apni range ke andar.
- Sirf padosi towers ek doosre ko rokte hain.
- `d = 0` ho to barabar heights allowed hain, aur unhe ek hi baar ginna hai.

> **Note:** d > 0 ho to pichhle tower ki allowed heights ek range nahi hoti. Beech me ek khaali hissa hota hai.

## Hal tak pahuncho

### Example 1: beech me khaali hissa

Maano heights 1 se 5 ki pichhli row 1, 1, 1, 1, 1 hai, d = 2 aur e = 3. Height 3 ke liye 3 ke andar wali range paanchon heights leti hai, yaani 5 tareeke. 1 ke andar wala beech heights 2, 3 aur 4 leta hai, yaani 3 tareeke. Bacha 2: heights 1 aur 5.

**Kyun ye example?** Isse ghatana dikhta hai: poori range minus khaali hissa, aur dono siron par koi special case nahi.

### Brute force

Har tower ki har height ke liye pichhle tower ki saari heights par loop chalao. 1000 towers aur 3000 heights par ye karib 9 billion steps hain.

### Optimal

Ek row rakho: abhi wale tower ki har height ke tareeke. Uske prefix sums banao. Agle tower ki height x ke liye x − e se x + e tak ka sum lo. d kam se kam 1 ho to x − d + 1 se x + d − 1 tak ka sum ghatao. Har state me kuch hi operations hain, to poora kaam karib 3 million steps ka hai.

## Code likho

Input padho, `countTowers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ropeway-tower-heights-with-saf-run]]

Time complexity O(n · V) hai aur extra space O(V) hai.

Aam galti: neeche wali aur upar wali range alag-alag jodna. d = 0 par dono me khud x aata hai. Ghatane ke baad modulus wapas jodna bhi yaad rakho.

**Jab ek state pichhli row ki poori range jodti hai, to prefix sums use O(1) bana dete hain.**
