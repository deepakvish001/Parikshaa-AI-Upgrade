## Samasya

**Rows badalti rehti hain, aur rows ki range me se test parcels ko trace karna hai.**

```text
Input     Output
3 3 4     2 2
RDL       0 2
DXD       0 3
LDD
2 1 3 1
1 2 DDD
2 1 3 1
2 2 3 3
```

Pehla parcel column 1 se column 2 me jaata hai aur row 2 me `X` paata hai. Row 2 ke `DDD` banne ke baad wahi parcel teeno rows paar karta hai.

## Samasya samjho

- Report ek row aur ek column hai; row 0 matlab parcel atka nahi.
- Atka hua parcel phir kabhi nahi hilta.
- Deewar patli hai: zyada se zyada 8 columns.

> **Note:** Width chhoti hai aur height badi. Har column ki ek entry wali table ko copy aur join karna sasta hai.

## Hal tak pahuncho

### Example 1: 3 columns wali deewar ke do blocks

Upar wala block columns 1, 2, 3 ko 2, 2 par bhejta hai, aur column 3 ko row 2 me jam karta hai. Neeche wala block 1, 2, 3 ko 1, 3, 3 par bhejta hai. Jodne par: column 1 pehle 2 phir 3. Column 2 pehle 2 phir 3. Column 3 row 2 me atka rehta hai.

**Kyun ye example?** Isse dikhta hai ki atki hui entry ko neeche wala block poori tarah chhodna hai.

### Brute force

Har parcel ko row dar row neeche chalao. 30000 rows aur 30000 events me ye karib 9 * 10^8 steps hain.

### Optimal

Rows ka block ek function hai: entry column se exit column, ya jam. Functions jud jaate hain, aur kram hai pehle upar wala, phir neeche wala. Rows par segment tree har node me ye table rakhti hai. Ek badlaav ek raasta O(w log h) me dobara banata hai. Test ko sirf ek column chahiye, isliye wo us column ko O(log h) cover karne wale nodes se upar se neeche le jaata hai.

## Code likho

Input padho, `trackParcels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:courier-wall-changing-rows-run]]

Time complexity O((h + q · w) · log h) hai aur extra space O(h · w) hai.

Aam galti: cover karne wale nodes galat kram me lagana, ya atke hue parcel ko aage chalana.

**Jab updates aur chhoti state ke lambe chain saath hon, to state functions ko segment tree me rakho.**
