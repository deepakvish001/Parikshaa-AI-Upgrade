## Samasya

**Line y = 0 hataane ke baad simple polygon ke tukde gino.**

```text
Input   Output
8       3
0 -2
6 -2
6 2
4 2
4 -1
2 -1
2 2
0 2
```

Line boundary se x = 0, 2, 4 aur 6 par milti hai. Andar wale hisse 0 se 2 aur 4 se 6 hain, to 2 kaat aur 3 tukde.

## Samasya samjho

- Nahar bina ant ki line hai, segment nahi.
- Corner se guzarna ya side ke upar chalna andar hona nahi hai.
- Khet me koi chhed nahi.

> **Note:** Simple polygon me line ka har andar wala hissa shape ko ek baar alag karta hai.

## Hal tak pahuncho

### Example 1: ek daant aur ek notch

Maano boundary line se x = 1 (paar), x = 4 (sirf chhoona) aur x = 9 (paar) par milti hai. Daayein chalte hue hum bahar hain, 1 ke baad andar. 4 par hissa khatam hota hai aur naya shuru, abhi bhi andar. 9 par bahar. Andar ke do hisse hain, to 3 tukde.

**Kyun ye example?** Chhoone wala point andar-bahar nahi badalta, par hisse ko tod deta hai.

### Brute force

Line aur boundary ke milne ke har point ko lo. Har padosi gap ke beech ke point ko ray se jaancho. Har gap ke liye saari sides par ek poora pass.

### Optimal

Walk aise corner se shuru karo jo line par nahi hai. Line par lagataar corners ek group hain, jagah sabse chhota x; group andar-bahar tabhi palat-ta hai jab pehle aur baad wale corners alag side par hon. Jo side ek taraf se doosri taraf koodti hai wo apne aap ek group hai, `x = cross(P, Q) / (yQ - yP)` par. Groups overlap nahi karte. Sort karo, aur har group par pehle andar ho to ek tukda jodo, phir zarurat ho to palto. Fractions ko cross multiplication se compare karo; 64 bits kaafi hain.

## Code likho

Input padho, `countPieces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canal-cuts-farm-into-pieces-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: paar karne wali sides ko pairs me ginna. Ye khet ke andar se line ko chhoone wale corner ko nahi dekh sakta.

**Crossings nahi, andar ke hisse gino.**
