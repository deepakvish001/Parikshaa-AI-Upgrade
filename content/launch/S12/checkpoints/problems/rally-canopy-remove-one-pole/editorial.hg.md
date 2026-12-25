## Samasya

**Ek andar wala khamba hatao taaki upper hull ke neeche ka area sabse chhota ho.**

```text
Input   Output
5       4 86
0 2
3 8
5 5
8 8
10 0
```

Khambe 2 aur 4 mod hain. Khamba 4 hatane par area ka do guna 86 bachta hai, jo khamba 2 ke 96 se kam hai.

## Samasya samjho

- Chhat khambon ki chotiyon ka upper convex hull hai.
- Jo khamba mod nahi hai wo chhat ko nahi pakadta, to use hatane se kuch nahi badalta.
- Ek seedhe tukde ke area ka do guna uski chaudai guna dono siron ki heights ka jod hai.

> **Note:** Saare numbers poore rehte hain: sabse bada jawab lagbhag `2·10^15` hai, jiske liye 64-bit type chahiye.

## Hal tak pahuncho

### Example 1: peak ke neeche chhupa khamba

Chotiyan (0,0), (5,100), (6,70), (10,0) lo. Chhat 0, 100, 0 par chalti hai, kyunki (6,70) (5,100) se aakhir tak ki line ke neeche hai. 5 wala khamba hatao: (0,0) se (10,0) ki line (6,70) ke neeche hai, to nayi chhat wahan mudti hai. Uske area ka do guna 6·70 + 4·70 = 700 hai, 0 nahi.

**Kyun ye example?** Hataye gaye mod ke padosiyon ko seedha nahi joda ja sakta.

### Brute force

Har andar wala khamba hatakar poori chhat dobara banao. Ye n points ke n hull hain, lagbhag 2.5 billion steps.

### Optimal

Upper hull ek baar stack se banao. Ek corner hatane par usse pehle aur baad wale corners chhat par hi rehte hain, to sirf wahi hissa badalta hai. Us hisse ke khambon par, hataye hue ko chhod kar, wahi stack chalao. Ek khamba zyada se zyada do aise hisson ke andar hota hai, to saare rebuild milakar linear hain. Jo khambe corner nahi hain wo purana area dete hain, unme sirf sabse chhote number wala candidate rakhna kaafi hai.

## Code likho

Input padho, `removePole` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rally-canopy-remove-one-pole-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: dono padosi corners ko seedhi line se jod dena. Unke neeche ka koi khamba ab bahar nikal kar chhat pakad sakta hai.

**Hull se deletion ek local repair hai, aur saare local repairs milakar linear kaam hain.**
