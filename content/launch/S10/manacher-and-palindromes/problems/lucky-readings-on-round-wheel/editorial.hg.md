## Samasya

**Wo (start box, n tak length) jodiyan gino jinki clockwise reading palindrome ho.**

```text
Input   Output
121     5
```

Wheel `121` par box 3 se reading `11` hai, jo ant ko paar karti hai. Length 2 me yahi ek lucky reading hai.

## Samasya samjho

- Reading box `n` se box `1` par ja sakti hai.
- Length `n` par rukti hai, yaani ek poora chakkar.
- Answer 10^10 tak jaata hai, isliye 64 bit lo.

> **Note:** Reading ko start box aur length tay karte hain, aur beech ka point aur length bhi.

## Hal tak pahuncho

### Example 1: barabar digits wala chhota wheel

Wheel `4499` par akele digits 4 dete hain. Length 2 me `44` aur `99` chalte hain, `49` aur `94` nahi. Length 3 ki koi reading nahi chalti: `449`, `499`, `994`, `944` sab fail. Par length 4 me box 2 se `4994` aur box 4 se `9449` milte hain. Total 8.

**Kyun ye example?** Isse dikhta hai ki poora chakkar bhi lucky ho sakta hai, jab start kisi run ke beech me ho.

### Brute force

Har reading banao aur ulte se milao, jo karib n^3 / 2 letter checks leta hai.

### Optimal

Har reading do baar likhi string ke andar milti hai. Uska beech ek letter ya gap hai, aur ghere par aise theek `2n` hain. Separators wali doubled string ke `n` se `3n-1` tak ke `2n` centres lo: ghere ka har beech ek baar aata hai, aur dono taraf kam se kam `n` characters hain. Sabse daayein palindrome ke andar mirrored radius dobara use karke saare radius nikalo. Radius `d` wala centre length `d`, `d-2`, waghera deta hai; sirf `n` tak wali, usi parity ki, rakho aur unki ginti jodo.

## Code likho

Input padho, `wheelReadings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lucky-readings-on-round-wheel-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: doubled string ke saare centres jodna, jisse zyadatar readings do baar gin jaati hain.

**Circle ke liye string double karo aur har beech ka point ek hi baar gino.**
