## Samasya

**Har rod ke liye ek poora number chuno taaki har palda theek `d[i]` se badle, aur absolute values ka total sabse kam ho.**

```text
Input           Output
6               17 5 4 4 0 2 -2
5 11 8 2 2 -2
1 2
2 3
3 4
4 1
2 5
4 6
```

Do latke palde apne rod tay kar dete hain. Phir cycle ke chaar rod me ek free value bachti hai, aur print hua jawab sabse kam work wala hai.

## Samasya samjho

- Rod apne dono paldon ko ek barabar badalta hai.
- `n` palde aur `n` rod hain, sab jude, to theek ek cycle hai.
- `-1` matlab koi poore numbers har palde ko santusht nahi karte.

> **Note:** Work karib `8·10^12` tak ja sakta hai, isliye 64-bit number lo.

## Hal tak pahuncho

### Example 1: ek square bina tail ke

Palde 1 se 4 ka square lo jisme `d = 3 5 4 2`. Rod 1-2 ka `x` ko `t` maano. Palde 2 se rod 2-3 `5 - t` ban jaata hai. Palde 3 se rod 3-4 `t - 1`. Palde 4 se rod 4-1 `3 - t`. Palde 1 par `t + 3 - t = 3` hai, to balance ho gaya. Work `|t| + |5 - t| + |t - 1| + |3 - t|` hai, jo 1 aur 3 ke beech kisi bhi `t` par sabse kam, yaani 7 hai.

**Kyun ye example?** Isse dikhta hai ki even cycle me ek free choice bachti hai aur beech ki values best hain.

### Brute force

Ek baar me ek rod par 1 kg jodo ya hatao aur states ko breadth first khojo. Badi values par states beqaboo ho jaate hain.

### Optimal

Ek rod wala palda us rod ko tay karta hai. Use doosre palde se ghatao aur dohrao. Sirf cycle bachta hai. Cycle par chalte hue har value ek tay number plus ya minus `t` hai. Odd cycle me pehla palda `2t` deta hai, jo even hona chahiye. Even cycle me `t` kat jaata hai, to paldon ka balance zaroori hai, aur work `t` se `n` numbers ki dooriyon ka sum hai. Median sabse chhota sum deta hai.

## Code likho

Input padho, `fixPans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pans-and-rods-stone-correction-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: even cycle me pehle rod ko zero chhod dena.

**Pehle tree chhilo, phir cycle me ek hi unknown bachta hai.**
