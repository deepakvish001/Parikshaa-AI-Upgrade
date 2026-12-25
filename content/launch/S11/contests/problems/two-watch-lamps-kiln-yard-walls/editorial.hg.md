## Samasya

**Do points ke liye convex polygon ki wo sides gino jo kam se kam ek ko dikhti hain, aur jo dono ko.**

```text
Input       Output
4 4         3 0
0 0         2 2
4 0         0 0
4 4         4 0
0 4
6 2 -1 -1
6 6 5 5
2 2 4 0
6 6 -2 -2
```

Sample 1 ki pehli raat daayein wala lamp 1 deewar dekhta hai aur neeche-left wala 2 alag deewarein, to ginti 3 aur 0 hai.

## Samasya samjho

- Deewar tab roshan hai jab lamp uski line ke strictly paar ho.
- Dono lamps alag alag jaanche jaate hain, phir jode jaate hain.
- Jo lamp bahar nahi hai, wo kuch roshan nahi karta.

> **Note:** Ek lamp se roshan deewarein yard ke charo taraf lagataar hoti hain.

## Hal tak pahuncho

### Example 1: hexagon ke paas door rakha lamp

Ek hexagon aur door east me ek lamp lo. Wo deewar 2, 3, 4 lagataar roshan karta hai. Door north wala doosra lamp 4 aur 5 roshan karta hai. Milakar 2, 3, 4, 5, aur sirf deewar 4 dono me hai.

**Kyun ye example?** Dono stretches thoda overlap karte hain, aur isi case me dhyan chahiye.

### Brute force

Har deewar ko dono lamps ke liye check karo. 20000 deewaron aur 10000 raaton me ye 400 million checks hain.

### Optimal

Yard ke andar ek point lo. Agar lamp bahar hai, to us point se lamp ki taraf ki ray ek roshan deewar kaatti hai. Ulti taraf ki ray ek andheri deewar kaatti hai. Inke beech har direction me andhere se roshan ek hi baar badalta hai, to binary search dono sire de deta hai. Phir do circular stretches ka intersection lo, ghoom kar aane wala hissa mat bhoolo.

## Code likho

Input padho, `litSides` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-watch-lamps-kiln-yard-wall-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: stretches ko seedhe intervals ki tarah intersect karna aur ghooma hua hissa kho dena.

**Bahar se convex shape ki sides ki ek hi lagataar chain dikhti hai.**
