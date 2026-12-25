## Samasya

**Fail hui readings ko chhodkar har station ka summary aur sabse garam din nikalo.**

```text
Input   Output
1       3 32.0000 2
3 2     3 27.6667 2
30 25   2
34 29
32 29
```

Saari readings maujood hain, isliye means 32 aur 27.6667 hain, dono stations pehli baar din 2 par peak karte hain, aur din 2 sabse garam hai.

## Samasya samjho

- `x` zero temperature nahi hai; wo koi temperature hi nahi hai.
- Kisi station ya din ki ek bhi reading na ho, ye ho sakta hai.

> **Note:** sabse garam din averages se tay hota hai, totals se nahi.

## Hal tak pahuncho

### Example 1: ek chhed, sab thande

Ek station `x, -8, -3` dikhata hai. Count 2 aur mean -5.5 hai. Sabse badi reading din 3 par -3 hai. Agar `x` ko 0 maante, to din 1 sabse garam dikhta aur mean galat hota.

**Kyun ye example?** zero se neeche, nakli 0 har maximum jeet jaata hai.

### Brute force

Har column aur har row ki asli readings ki list banao, phir sum, length aur pehla maximum lo. Ye sahi hai aur har cell ek baar dekhta hai, Python loops mein.

### Optimal

`real = ~np.isnan(temps)` se `sum(axis=0)` counts deta hai. Jin columns ka count 0 se zyada hai un par `axis=0` wale `np.nanmean` aur `np.nanargmax` baaki kaam karte hain; `nanargmax` pehla maximum deta hai aur khaali column par error deta hai, isliye unhe bahar rakhna padta hai. Dinon ke liye wahi rows rakho jinme koi reading hai, `axis=1` par `nanmean` lo, aur jeetne wali position ko asli din number mein badlo.

## Code likho

Input padho, `summarise` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d * h) hai aur extra space O(d * h) hai.

Aam galti: `NaN` ko 0 se badal dena, ya ye bhoolna ki chhaani hui rows ke andar ki position din ka number nahi hai.

**nan functions chhed chhod dete hain, par poora khaali slice sambhalna tumhara kaam hai.**
