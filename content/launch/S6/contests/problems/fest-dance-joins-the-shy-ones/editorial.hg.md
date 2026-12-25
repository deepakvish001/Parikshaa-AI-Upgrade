## Samasya

**Aakhir me dancers gino aur wo aakhri minute batao jab koi juda.**

```text
Input   Output
3 4     6 2
D121
12..
.41D
```

Row 1 me pehle D ke paas wala `1` student minute 1 par judta hai, aur do aur bhi. Tab doosri row ke `2` student ke do padosi nach rahe hote hain aur wo minute 2 par judta hai. Kul 6 nachte hain.

## Samasya samjho

- Digit batata hai ki us student ko kitne nachte padosi chahiye.
- Jo bhi taiyaar hain wo sab ek hi minute me shuru karte hain.
- Koi naya na jude to minute 0 hai.

> **Note:** Dancer kabhi nahi rukta, isliye sharmile student ka counter sirf badhta hai.

## Hal tak pahuncho

### Example 1: ek student jo dono taraf ka wait karta hai

Ek row `D12D` lo. Minute 1 par `1` wala student left wala D dekhkar judta hai. Us waqt `2` wale ko sirf right wala D dikhta hai. Minute 2 par use do dancers dikhte hain aur wo judta hai. Chaar nachte hain aur aakhri minute 2 hai.

**Kyun ye example?** Doosra student shuru se ek dancer ke paas hai, par use doosri taraf ka intezaar karna padta hai.

### Brute force

Har minute saare cells check karo. Lamba patla corridor hazaaron minutes le sakta hai, to cost 10^10 ke paas pahunchti hai.

### Optimal

Saare pehle dancers ko minute 0 ke saath queue me daalo. Order me nikaalo. Har ek apne har sharmile padosi ke counter me 1 jodta hai. Jab counter digit ke barabar ho, us student ko current minute plus 1 do aur queue me daalo. Queue me minutes badhte order me hote hain, to aakhri element ke paas jawab hai.

## Code likho

Input padho, `danceFloor` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-dance-joins-the-shy-ones-run]]

Time complexity O(r · c) hai aur extra space O(r · c) hai.

Aam galti: aam spreading code copy karna, jisme pehla nachta padosi hi cell chalu kar deta hai.

**Jab cell ko kai padosi chahiye, to unhe gino aur exactly ek baar action lo.**
