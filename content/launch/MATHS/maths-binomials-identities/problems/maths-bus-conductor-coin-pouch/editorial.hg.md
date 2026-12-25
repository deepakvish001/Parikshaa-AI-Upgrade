## Samasya

**`a` sikkon aur `b` notes ki wo lines gino jinme pouch kabhi 0 se neeche ya `d` se upar na jaye.**

```text
Input     Output
3 3 0 1   1
```

Ek sikke ki jagah aur shuru me khaali pouch: line sikka, note, sikka, note, sikka, note hi ho sakti hai. Bas ek.

## Samasya samjho

- Pouch ki ginti `c` se har passenger par ek upar ya neeche hoti hai.
- Aakhir me `c + a - b` hoti hai. Yeh `0..d` se bahar ho to koi order nahi chalta.
- Ek tarah ke passengers me fark nahi karte.

> **Note:** Koi deewar na ho to `C(a+b, a)` orders hote hain.

## Hal tak pahuncho

### Example 1: ek bahut chhoti pouch

2 sikka wale, 2 note wale, 1 sikke ki jagah aur shuru me 1 sikka lo. Line note se shuru hogi aur baari-baari chalegi: note, sikka, note, sikka. Jawab 1 hai. Formula a wali class se C(4,2) deta hai, aur mirror class se C(4,0) aur C(4,3) ghatata hai: 6 - 1 - 4 = 1.

**Kyun ye example?** 6 me se kai orders dono deewaron ko chhoote hain, isliye signs zaroori hain.

### Brute force

Table: kitne sikka wale aur note wale nikal chuke. Isme karib a guna b cells hain, sabse bade case me 250 billion.

### Optimal

Pouch ki ginti ko path ki tarah socho. Bura path -1 ya d+1 ko chhoota hai. Pehli baar chhoone par use palto aur palte hue end tak ke saare paths gino. Dono deewar chhoone wale paths do baar hat jaate hain, to phir palto aur unhe wapas jodo, aur aise hi aage. Palte hue ends upar steps ki ginti me har d+2 par dohrate hain. To har us j ke liye `C(n, j)` jodo jiska remainder a jaisa hai, aur b-c-1 wale remainder ke liye ghatao.

## Code likho

Input padho, `countQueues` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-bus-conductor-coin-pouch-run]]

Time complexity O(a + b) hai aur extra space O(a + b) hai.

Aam galti: har deewar par sirf ek mirror lagana, ya repeat length d+1 lena.

**Do deewaron ka matlab hai dohrate mirrors, aur d+2 ke step wala sum.**
