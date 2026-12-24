## Samasya

**Har gate ke liye wo gate batao jo gate 1 se aate hue usse theek pehle padta hai.**

```text
Input   Output
6       0 3 1 5 1 3
3 1
2 3
1 5
4 5
6 3
```

Channels 3-1 aur 1-5 gate 1 ko chhoote hain, to 1, gates 3 aur 5 ko feed karta hai. Baaki channels phir 3 aur 5 se bahar ki taraf jaate hain.

## Samasya samjho

- Channel sirf ek connection hai; uske do numbers ke kram ka koi matlab nahi.
- Gate 1 se kisi bhi gate tak theek ek raasta hai, to har gate ka ek hi feeder hai.
- Gate 1 ko `0` milta hai.

> **Note:** `n - 1` channels hain aur sab jude hain, isliye koi loop nahi.

## Hal tak pahuncho

### Example 1: ulta likha hua channel

4 gates lo jinke channels 3-2, 2-1 aur 4-3 hain. 1 se shuru karo: uska padosi 2 hai, to 1, 2 ko feed karta hai. 2 ke padosi 3 aur 1 hain; 1 chhodo, to 2, 3 ko feed karta hai. 3 se 2 chhodo, aur 3, 4 ko feed karta hai.

**Kyun ye example?** Har jodi me door wala gate pehle likha hai, to likhe hue kram par bharosa karoge to galat jawab aayega.

### Brute force

Known gates ka set rakho aur saare channels baar baar dekho jab tak sab known na ho jayein. Kharab kram me har baar ek hi gate pata chalta hai, yaani lagbhag n square steps.

### Optimal

Har gate ke padosiyon ki list banao. Gate 1, phir uske padosi, phir unke padosi visit karo. Jab gate `x` se aise padosi `y` par jao jo `x` ka feeder nahi, to likho ki `x`, `y` ko feed karta hai. Har channel do baar dekha jaata hai.

## Code likho

Input padho, `feeders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canal-which-gate-feeds-each-ga-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: chhote number wale ya pehle likhe number wale gate ko feeder maan lena.

**Bina disha wali edge ko disha is baat se milti hai ki tum chalna kahan se shuru karte ho.**
