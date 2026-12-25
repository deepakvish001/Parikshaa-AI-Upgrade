## Samasya

**Do dials ki aisi setting dhoondho jise button nahi badalta, zyada se zyada 900 baar dabakar.**

```text
Input     Output
7 4       6 6
1 3 2 5
2 5 6 5
5 5 6 6
7 1 7 2
```

`(6, 6)` par teen rules lagte hain. Wo left par zyada se zyada 6 aur right par 6 maangte hain, to box phir `6 6` dikhata hai.

## Samasya samjho

- Ek baar dabane se ek setting ke dono naye numbers pata chalte hain.
- Dial upar ghumane se koi naya number chhota nahi hota.
- Koi bhi resting setting sahi hai.

> **Note:** `ask` ki har call tumhari di hui setting se shuru hoti hai. Button dabana ek ke baad ek judta nahi.

## Hal tak pahuncho

### Example 1: box ke peeche chalna

Maan lo 1000 se neeche har setting par box `x + 1` aur `y + 1` dikhata hai, aur upar 1000. `1 1` se baar baar dabao to har baar ek step milta hai, aur 999 baar dabana padta hai.

**Kyun ye example?** Ye pehla natural tareeka hai, hamesha sahi, par bahut slow.

### Brute force

Har setting try karo. `n` 10^9 ho to 10^18 settings hain.

### Optimal

Right dial ko beech ki value `y` par rakho. Left dial par bisect karo: naya number `x` se bada ho to is row me `x` se upar koi number rukta hai, warna neeche. Karib 30 baar me koi `x` ruk jaata hai. Ab right dial dekho. Wo upar gaya to koi bhi setting lo jisme dials kam se kam `x` aur `y` hain: vaade se uske naye numbers bhi kam se kam `x` aur `y` se zyada hain. To ye kona tumhe bahar nahi bhejta, aur ek resting setting isi me hai. Dono neeche wale ends badhao. Right dial neeche gaya to doosra kona lo. Right dial ki range har baar aadhi hoti hai: 30 · 30 baar.

## Code likho

Input padho, `findResting` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-dial-toy-resting-setting-run]]

Time complexity O(log² n) presses hai aur extra space O(1) hai.

Aam galti: upar jaane par left dial ka neeche wala end badhana, par neeche jaane par uska upar wala end bhool jaana. Tab koi aage ki row kone ke bahar ruk sakti hai aur galat taraf le jaati hai.

**Jab badhne wala map ek point par upar dhakelta hai, to us point ke upar ka sab kuch upar hi rehta hai.**
