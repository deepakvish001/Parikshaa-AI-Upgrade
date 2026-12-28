## Samasya

**Har picture ke padosi channels ke har group ko uske apne mean aur variance se level karo.**

```text
Input             Output
1                 -1.3416394 -0.4472131
2 2 1 2 0.00001   1.8944263 3.6832789
2 1 2             -0.5773501 -0.5773501
1 2               -0.1547002 4.4641007
0 1               -0.9999950 0.9999950
given             -0.9999900 2.9999900
1 3               0.0000000 0.0000000
5 7               -0.9999996 2.9999996
10 10
10 20
```

Ek group mein picture 0 ka mean 4 hai, isliye channel 1 channel 0 se upar rehta hai. Do groups mein gain aur shift se pehle dono channels -1, 1 bante hain.

## Samasya samjho

- Kul `N * G` means hain, har picture ke har group ka ek.
- `gain` aur `shift` mein har channel ka ek number hai, chahe kai channels ek mean baantte hon.
- Poochhe hue `G` ka kram hi output ka kram hai.

> **Note:** Kuch bhi doosri pictures par depend nahi karta, isliye ye 1 ya 2 ke batch par bhi chalta hai, jahan batch ke average bahut hilte hain.

## Hal tak pahuncho

### Example 1: ek ek number wale chaar channels, do groups

Channels 2, 6, 10, 30 hain, gain 1, shift 0 aur bahut chhota eps. Pehla group 2, 6: mean 4, spread 2, isliye -1, 1. Doosra group 10, 30: mean 20, spread 10, isliye -1, 1. Ek group mein mean 12 aur spread 10.77 hai: -0.928, -0.557, -0.186, 1.671.

**Kyun ye example?** Wahi chaar numbers do jawab dete hain, aur sirf baantne ka tareeka badla hai.

### Brute force

Har group ke numbers ek list mein jodo aur un par teen baar chalo. 6 million numbers aur `G` ki chaar values par ye 70 million se zyada Python steps hain.

### Optimal

Padosi channels ke numbers memory mein saath saath hote hain. Isliye `reshape(N, G, -1)` bina kuch hilaye har row mein ek group rakh deta hai. Last axis par mean aur variance lo, wo axis bacha kar rakho, level karo, aur `(N, C, H, W)` par wapas aao. Phir `(C, 1, 1)` shape wale gain channel axis se milte hain.

## Code likho

Input padho, `level_groups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q N C H W), all inside NumPy hai aur extra space O(N C H W) hai.

Aam galti: `C` ko `(C // G, G)` mein todna. Shapes baith jaati hain, par group har `G`-ve channel se ban jaata hai.

**Tay karo ki mean kaun baantega, un numbers ko apna axis do, aur baaki sirf ek average hai.**
