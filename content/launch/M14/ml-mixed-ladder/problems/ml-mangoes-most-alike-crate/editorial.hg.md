## Samasya

**Known aamon se columns ko barabari par lao aur har naye aam ko sabse paas ke centre wale crate mein do.**

```text
Input                 Output
1                     1 2.061553
4 2 3 2               0 1.000000
200.00 10.00 1.00 0
300.00 10.00 1.00 0
200.00 14.00 1.00 1
300.00 14.00 1.00 1
350.00 13.00 7.00
250.00 12.00 1.00
```

Barabar units mein pehla naya aam crate 1 se 2.061553 aur crate 0 se 2.5 door hai; doosra dono se 1 door hai aur crate 0 mein jaata hai.

## Samasya samjho

- Mean aur spread sirf `known` se aate hain, aur `new` unse bas naapa jaata hai.
- Jo column known aamon mein kabhi nahi badalta wo chhoot jaata hai, chahe naye aam mein wahan farq ho.
- Barabar distance ho to sabse chhota crate number milta hai.

> **Note:** Barabar units mein 1 ka kadam matlab us column ka ek aam farq, isliye grams, kilograms aur centimetres sab ek hi bhasha bolte hain.

## Hal tak pahuncho

### Example 1: do aam, do columns

Known hain (100, 5) crate 0 mein aur (300, 7) crate 1 mein. Mean 200 aur 6, spread 100 aur 1, isliye centres (-1, -1) aur (1, 1). Naya aam (180, 7) banta hai (-0.2, 1). Wo crate 0 se 2.154 aur crate 1 se 1.2 door hai.

**Kyun ye example?** Seedhe numbers mein crate 0 tak ke 80 grams crate 1 tak ke 120 grams se jeet jaate, aur length ki baat suni hi nahi jaati.

### Brute force

Naye aam, crates aur columns par loop chalao. 5,000 aam, 10 crates aur 8 columns par ye 400,000 chhote steps hain, saade Python mein dheema par sahi.

### Optimal

Wo columns dhoondho jahan sabse badi known value sabse chhoti se upar hai. Dono tables ko known mean aur spread se badlo, har crate ki rows ka average lo, aur NumPy se har nayi row mein se har centre ek saath ghatao.

## Code likho

Input padho, `pick_crates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m k) d) hai aur extra space O((n + m k) d) hai.

Aam galti: Mean aur spread saari rows milakar nikalna. Tab aaj ki delivery ka ek ajeeb aam baaki sabka crate badal deta hai.

**Scale known rows se seekho, phir usse sirf naapo.**
