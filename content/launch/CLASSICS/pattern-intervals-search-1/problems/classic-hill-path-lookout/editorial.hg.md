## Samasya

**Kam unchaiyan padhkar koi ek aisa patthar dhundo jo apne padosiyon se uncha ho.**

```text
Input                        Output
12                           6
2 5 3 4 7 9 6 1 8 10 12 11
```

Patthar 6 ki unchai 9 hai, pehle 7 aur baad me 6, to wo chalta hai. Patthar 2 aur 11 bhi maane jaate.

## Samasya samjho

- Padosiyon ki unchai kabhi barabar nahi, isliye har kadam chadhai ya utraai hai.
- Raaste ke bahar har cheez se neeche maana jaata hai.
- Koi bhi ek nigrani wala patthar sahi jawab hai.

> **Note:** Raasta sorted hona zaroori nahi. Phir bhi aadha karna chalta hai, kyunki humein bas ek patthar chahiye, koi khaas value nahi.

## Hal tak pahuncho

### Example 1: saat patthar

1, 3, 6, 4, 2, 5, 8 lo. Beech wala patthar 4 uncha hai aur agla 2: utraai hai, to bayan hissa 1, 3, 6, 4 rakho. Uska beech 3, 6 tak chadhta hai, to 6, 4 rakho. Ab 6 se 4 utraai hai, to sirf 6 bacha.

**Kyun ye example?** Raaste me do peak hain, 6 aur 8, aur search doosre ko dekhe bina ek par tik jaata hai.

### Brute force

Shuru se chalo jab tak koi patthar dono padosiyon se uncha na mile. Sahi hai par saari `n` unchaiyan padh sakta hai.

### Optimal

Aisi range rakho jisme nigrani wala patthar pakka ho. Beech aur agla patthar dekho. Raasta chadhta ho to daayein chadhte hue choti milegi hi, kyunki ant me zameen girti hai: `mid + 1` se `high` rakho. Girta ho to isi wajah se `low` se `mid` rakho. Lagbhag 17 kadam me ek patthar bachta hai. Interviewer aksar aage grid me peak poochta hai.

## Code likho

Input padho, `peakStone` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-hill-path-lookout-run]]

Time complexity O(log n) hai aur extra space O(1) hai.

Aam galti: sabse uncha patthar dhundna, ya bhool jaana ki pehla aur aakhri patthar bhi jawab ho sakte hain.

**Dhalaan ke upar ki taraf chalo; chadhai hamesha choti tak le jaati hai.**
