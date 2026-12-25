## Samasya

**Formula ka har element uske total atoms ke saath alphabetical order me print karo.**

```text
Input     Output
(NH4)2S   H 8
          N 2
          S 1
```

`(NH4)2S` me group do guna hota hai, to N ke 2 atoms aur H ke 8 bante hain, aur S ka 1 judta hai.

## Samasya samjho

- Count usse theek pehle wale element ka hota hai.
- `)` ke baad ka number poore group ka hota hai.
- Group ke andar group ho sakta hai, to unke numbers guna hote hain.

> **Note:** Totals 10^18 tak ho sakte hain, isliye 64-bit integers lo, aur JavaScript me BigInt.

## Hal tak pahuncho

### Example 1: group ke andar group

`(Mg(Cl3)2)4` lo. Right se, aakhri number 4 bahar wala group multiplier 4 ke saath kholta hai. Agla number 2 andar wala group 4 guna 2, yaani 8 ke saath kholta hai. `Cl3` se 24 atoms milte hain. Andar ka bracket band hone ke baad `Mg` se 4 atoms.

**Kyun ye example?** Isse dikhta hai ki element sirf apne aas paas wale groups se guna hota hai, bagal wale groups se nahi.

### Brute force

Har group ki table rakho, `)` par guna karo aur bahar wali me jodo. Gehre formula me bahut names hon to wahi entries hazaron baar copy hoti hain.

### Optimal

Right se left padho, taaki group ka number uske andar ki cheezon se pehle mile. Ek stack rakho jiska top current jagah ke aas paas ke saare numbers ka product hai. `)` par top guna number push karo. `(` par pop karo. Element par uska count guna top table me jodo. Aakhir me table names ke order me print karo. Har character ek hi baar dekha jaata hai.

## Code likho

Input padho, `atomCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-lab-formula-atom-count-run]]

Time complexity O(L + u log u), L is the length and u the number of different elements hai aur extra space O(L) hai.

Aam galti: Sirf ek digit padhna, ya group ke bajay ab tak ke saare atoms ko guna karna.

**Multiplier stack me rakho; formula kabhi expand mat karo.**
