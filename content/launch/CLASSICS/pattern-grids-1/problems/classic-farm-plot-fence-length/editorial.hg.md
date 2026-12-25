## Samasya

**Saare khet squares ke outline ki kul lambai nikaalo.**

```text
Input       Output
5 5         12
0 0 0 0 0
0 0 1 0 0
0 1 1 1 0
0 0 1 0 0
0 0 0 0 0
```

5 khet squares plus ka aakaar banate hain, unki kul 20 sides hain. 4 jodiyan ek side baant-ti hain, aur har jodi 2 sides chhupa deti hai. Bachti hain 12.

## Samasya samjho

- Side par baad tab lagti hai jab uske paar paani ho ya map khatam ho jaaye.
- Do khet squares ke beech wali side par kuch nahi lagta.
- Alag alag khet aur andar ke talaab, sab gine jaate hain.

> **Note:** Jude hue kheton ki search ki zaroorat nahi. Har side ka faisla uske dono taraf ke squares dekh kar ho jaata hai.

## Hal tak pahuncho

### Example 1: andar talaab wala khet

Rows `1 1 1`, `1 0 1` aur `1 1 1` lo. 8 khet squares hain, yaani 32 sides. Ring me ghoomte hue 8 saanjhi sides milti hain. Baad 32 - 16 = 16 metre hai.

**Kyun ye example?** Beech wala square khet ke andar ka talaab hai. Bahar ke kinare par 12 metre lagte hain aur talaab ke liye 4 metre aur.

### Brute force

Map ke chaaron taraf paani ka ghera lagao, phir har square ko right aur neeche wale padosi se milao aur wo jodiyan gino jahan khet paani se milta hai. Ye pehle se tez hai, karib 200000 comparisons, par ek doosri badi grid banani padti hai.

### Optimal

Har khet square 4 sides se shuru karta hai. Side se jude do khet dono wo side kho dete hain, to total 2 kam hota hai. Sirf upar wala aur left wala square dekho. Tab har saanjhi jodi theek ek baar dikhti hai, baad wale square se. Extra grid nahi chahiye.

## Code likho

Input padho, `fenceLength` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-farm-plot-fence-length-run]]

Time complexity O(R · C) hai aur extra space O(1) extra hai.

Aam galti: sirf un padosiyon ko ginna jo map ke andar hain aur paani hain. Tab map ke kinare wali sides chhoot jaati hain.

**Har cell ke 4 gino, phir har saanjhi side ke 2 wapas lo.**
