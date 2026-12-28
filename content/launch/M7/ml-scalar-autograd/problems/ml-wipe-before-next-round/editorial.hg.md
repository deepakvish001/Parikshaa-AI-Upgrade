## Samasya

**Chaar parameters ko ek round mein ek row par train karo, jahan har parameter apne din par apne page ki poori bachat se chalta hai.**

```text
Input     Output
1         2.000000 0.000000 0.600000 1.300000
2 0.05    0.000000 -16.000000 0.000000 0.000000
2 0 0 1
1 0 2 1
1 3
2 2.2
```

b do round rukta hai, isliye wo ek baar mein -8 aur -4 dono se chalta hai: 0 + 0.05 * 12 = 0.6. w ka din kabhi nahi aata, isliye uske page par -16 hi rehta hai.

## Samasya samjho

- `every[i]` rounds ko pehli row se ginta hai, pichhle move se nahi.
- Wipe sirf slope ko chhoota hai; parameter ki value wahi rehti hai.
- Ant mein bache hue slopes bhi jawab ka hissa hain.

> **Note:** Ek step se pehle kai rounds jodna hi wo tareeka hai jisse chhoti machine par bada batch train hota hai.

## Hal tak pahuncho

### Example 1: do rounds, ek parameter

Maan lo loss w minus 3 ka square hai, w = 1 aur rate 0.1. Slope -4 hai, isliye w 1.4 ho jaata hai. Agla slope -3.2 hai. Page wipe ho to w 1.72 par jaata hai. Bina wipe ke page par -7.2 hai aur w 2.12 par kood jaata hai.

**Kyun ye example?** Pehla step dono tareekon mein ek jaisa hai, isliye ek round ka test ye galti kabhi nahi dikhata.

### Brute force

Saare rounds ke saare slopes rakho aur har din sahi tukda jodo. Lambe intezaar mein wahi rounds chaar parameters ke liye padhe jaate hain, aur list badhti jaati hai.

### Optimal

Sirf ye chaar parameters hi aage zinda rehte hain, aur `settle` unmein pehle se jodta hai. Isliye page apne pichhle wipe ke baad ka running sum hai. Settle ke baad parameters ko dekho: apne din par parameter poora page chukata hai aur sirf uska page saaf hota hai. Round ke saare slopes pehle move se pehle mil chuke the, isliye chaaron ka kram matter nahi karta.

## Code likho

Input padho, `train` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: Saare pages ek saath wipe karna. Sab saath chalen to ye sahi hai, par yahan ye doosron ki bachat phenk deta hai.

**Settle jodta hai, isliye jo step leta hai wahi page bhi saaf kare.**
