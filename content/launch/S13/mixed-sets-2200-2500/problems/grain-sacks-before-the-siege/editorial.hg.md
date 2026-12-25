## Samasya

**Padosi kilon ke beech boriyan aise le jao ki har kila apni range me aa jaaye, sabse kam sikkon me.**

```text
Input     Output
5         23
6 3 5
1 3 6
1 0 1
2 3 4
1 2 7
3 1 4 5
```

Kile 4 aur 5 ko ek ek bori aur chahiye, to raaste 3 par 2 boriyan jaati hain. Kila 3 apni bori deta hai aur ek kile 2 se leta hai. Tab kile 2 ko kile 1 se 3 chahiye. Kharch 9 + 1 + 8 + 5 = 23 hai.

## Samasya samjho

- Kile ki ant ki ginti uski range ka koi bhi number ho sakti hai.
- Har raaste par sirf kul ginti aur direction ka matlab hai.
- Jawab `-1` theek tab hai jab saari boriyon ka jod `low` aur `high` ke jodon ke beech nahi aata.

> **Note:** Boriyan kile se hokar guzar sakti hain. Isliye kaam ke kram ka koi role nahi.

## Hal tak pahuncho

### Example 1: do kile aur ek raasta

Kile 1 me 5 boriyan hain aur range 1 se 3 hai, kile 2 me 0 hain aur range 2 se 9 hai. Raaste par 2 se 4 boriyan ja sakti hain. Toll 7 ho to `x` boriyon ka kharch 7 · `x` hai, to lowest point 2 par hai aur 14 leta hai. Kila 2 ke liye 2 boriyan theek hain.

**Kyun ye example?** Kila raaste ko ek range deta hai, aur toll best value ko 0 ki taraf kheenchta hai.

### Brute force

Har raaste ke liye boriyon ki har ginti ka kharch rakho. Ye ginti 200 million tak ja sakti hai, aur raaste 40000 hain.

### Optimal

`f(x)` ko sabse kam kharch maano jab raaste `i` par `x` boriyan jaati hain. Ek kile ke baad `x` par nayi value, `high − low` lambi range ki sabse achhi purani value hai. Isse graph ka girta hissa aur chadhta hissa ek doosre se door khiskte hain. Phir toll dono hisson me 0 par `toll` weight ka ek mod jodta hai. Graph convex rehta hai, isliye sirf uske mod rakho: girte wale ek heap me, chadhte wale doosre me, har ek ka ek common shift. Mod galat taraf aaye to utna hi weight lowest point ke paar le jao aur uska kharch jodo. 100 tak ka toll zyada se zyada 100 mod le jaata hai. Ant me `f` ko 0 par padho.

## Code likho

Input padho, `cheapestSupply` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:grain-sacks-before-the-siege-run]]

Time complexity O(n · T · log n), T is the largest toll (at most T bends move for a toll, usually only a few) hai aur extra space O(n) hai.

Aam galti: har raaste ke liye turant sabse sasti ginti chun lena. Baad wale kile ko doosri ginti chahiye ho sakti hai.

**Convex kharch ke liye sirf uske mod chahiye, aur lowest point unhe do heaps me baant deta hai.**
