## Samasya

**Wo pieces gino jo aage se aur, ulta aur palta karke, peeche se same padhe jaayein.**

```text
Input   Output
bodxx   5
```

`bodxx` me odd piece ka beech wala letter `o` ya `x` hona chahiye, jisse akele letters aur `bod` milte hain. Even piece sirf `xx` hai.

## Samasya samjho

- Piece tab sahi hai jab left se `j`-wa letter right se `j`-we letter ka palta roop ho.
- Odd piece ka beech wala letter khud apna palta roop hona chahiye.
- Answer 5 billion ke paas ja sakta hai, isliye 64 bit lo.

> **Note:** Do baar palatne par wahi letter wapas aata hai. Isi se mirrored centres barabar rehte hain.

## Hal tak pahuncho

### Example 1: ek pair wali chhoti row

`obdo` me akela `o` do baar ginta hai. `b` aur `d` ke beech wala centre `bd` deta hai, aur ek baar aur badhne par `o` ka `o` se match hota hai, to `obdo` bhi. Total 4, aur akele `b` aur `d` kuch nahi jodte.

**Kyun ye example?** Isse dikhta hai ki even piece do alag letters se banta hai, par akela pair letter kabhi nahi.

### Brute force

Har 2n-1 centre se piece tab tak badhao jab tak sire match karein. 100000 `o` ki row me karib 5 billion steps lagte hain.

### Optimal

Sahi piece ke dono sire se ek letter kaatne par bhi sahi piece bachta hai, to har centre ka bas sabse bada radius chahiye. Separators daalo taaki even aur odd ek jaise dikhein. Agar centre ab tak ke sabse daayein sahi block ke andar hai, to block use ek mirrored centre se jodta hai: us radius se shuru karo, block ke kinare par kaato, phir badhao. Radius `d` wala centre `(d+1)/2` pieces jodta hai. Jis beech wale letter ka flip nahi, wo kuch nahi jodta.

## Code likho

Input padho, `mirrorPieces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:glass-signboard-seen-from-behi-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: normal palindrome code chipka dena, jo `b` ko `b` se match karne deta hai.

**Radius method har us matching niyam par chalta hai jo mirror hone par consistent rahe.**
