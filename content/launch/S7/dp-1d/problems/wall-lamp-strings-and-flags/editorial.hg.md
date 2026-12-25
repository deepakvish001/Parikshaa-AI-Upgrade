## Samasya

**Deewar ko jhandon aur lamp strings se dhakne ke tareeke gino, jahan do strings kabhi saath na hon.**

```text
Input   Output
5 2     6
```

5 metre aur 2 metre ki strings me bina string ki 1 deewar hai, ek string wali 4, aur do strings wali 1 (SFS).

## Samasya samjho

- `n` deewar ki lambai hai aur `L` ek lamp string ki lambai.
- Jhanda hamesha 1 metre dhakta hai.
- Deewar par kram matter karta hai.

> **Note:** Jawab modulo 1000000007 lena hai. Har addition ke baad reduce karo.

## Hal tak pahuncho

### Example 1: 3 metre ki strings

n = 7 aur L = 3 lo. 1 aur 2 metre ki ginti 1 hai. 3 ki 2 hai. 4 ki 2 + 1 = 3. 5 ki 3 + 1 = 4, 6 ki 4 + 1 = 5, aur 7 ki 5 + 2 = 7.

**Kyun ye example?** L = 3 se saaf dikhta hai ki pehle ki kaun si value dobara lagti hai aur wo chaar jagah peeche kyun hai.

### Brute force

Left se har jagah dono pieces try karo aur poori deewarein gino. Deewarein exponential badhti hain, isliye ye 100000 metre tak nahi pahunchta.

### Optimal

`ways[i]` ko `i` metre ki deewar ka jawab maano. Uska aakhri piece dekho. Agar jhanda hai, to pehle `i - 1` metre koi bhi sahi deewar ho sakte hain. Agar lamp string hai, to usse pehle jhanda hona chahiye, jab tak string hi poori deewar na ho. To `i == L` par 1 jodo, aur `i > L` par `ways[i - L - 1]`. Har value do pichhli values se banti hai, isliye ek loop kaafi hai.

## Code likho

Input padho, `countWalls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wall-lamp-strings-and-flags-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: string wale ant ke liye `ways[i - L]` lena. Isse do strings saath saath aa jaati hain.

**Padosiyon ka niyam aksar aakhri block me hi daal sakte ho: block ko uske pehle wale separator ke saath lo.**
