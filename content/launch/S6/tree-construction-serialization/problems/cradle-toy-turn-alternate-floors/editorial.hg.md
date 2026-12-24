## Samasya

**Odd floor ke har moti ki sides badlo aur naya record print karo.**

```text
Input           Output
7               5 8 0 0 3 0 0
5 3 0 0 8 0 0
```

Sirf upar wale moti ki dono sides alag hain, aur wo floor 1 par hai, isliye ab 8, 3 se pehle likha jaata hai.

## Samasya samjho

- Record moti, left side, right side hai, aur `0` khaali side.
- Floor number upar 1 se shuru hota hai.
- Badli hui side apne neeche ke sab kuch ke saath jaati hai.

> **Note:** Neeche ki adal badal se kisi moti ka floor nahi badalta, to floor purane khilone se hi padh sakte ho.

## Hal tak pahuncho

### Example 1: floor 3 par bhi adal badal

1 2 4 0 0 0 0 lo. Moti 1 floor 1 par hai, to sides badlti hain aur `0` pehle likha jaata hai. Moti 2 floor 2 par hai aur 4 ko left me hi rakhta hai. Moti 4 floor 3 par hai aur do khaali sides badalta hai. Record 1 0 2 4 0 0 0 hai.

**Kyun ye example?** Ek chhote khilone me dono tarah ke floor dikh jaate hain.

### Brute force

Record ko recursion se padho aur dobara likho. Idea sahi hai, par 100000 motiyon ki chain seedhi recursion ke liye bahut gehri hai.

### Optimal

Khaali jagahon ke stack se record padho, taaki har moti ko apna left aur right item pata chale. Phir upar se khilona dobara likho aur stack me floor bhi rakho. Odd floor par right item pehle likhte hain, even floor par left. `0` waise hi likha jaata hai.

## Code likho

Input padho, `turnedRecord` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cradle-toy-turn-alternate-floo-run]]

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: har floor par adal badal karna. Wo mirror image hai, dadi ne aisa nahi kiya.

**Jab badlav depth par tika ho, to depth ko stack par saath rakho.**
