## Samasya

**Har joint pair ke liye kam se kam pipes batao, jab twin joints ke beech bypass pipe bhi hai.**

```text
Input   Output
4       3
4 7     1
2 3     2
9 2     0
6 6
```

Joint 4 se 2 par jao, 3 par cross karo, aur neeche 7 par jao. Bypass ke bina route 4, 2, 1, 3, 7 me 4 pipes lagte.

## Samasya samjho

- Joint ka number hi uski jagah batata hai: `i` ke upar wala joint `i / 2` hai, neeche round karke.
- Twins do alag joints hain jinka upar wala joint same hai.
- Start aur end same ho to jawab `0` hai.

> **Note:** Bypass sirf route ke top par ek pipe bachati hai, jahan dono sides warna upar jaakar phir neeche aati.

## Hal tak pahuncho

### Example 1: door ki branches ke do joints

Joints 12 aur 7 lo. 12 bada hai, to wo 6 banta hai aur hum 1 ginte hain. Ab 7 aur 6 dono joint 3 ke neeche hain, yaani twins. Ek bypass pipe unhe jodti hai, aur jawab 2 hai.

**Kyun ye example?** Twins ek step ke baad bante hain, isliye har move ke baad check dobara karna padta hai.

### Brute force

Tank tak ke dono routes list me banao, common hissa dhundo, aur bache hue do hisse jodo. Sides alag hoti hon to 1 ghatao. Yahan ye kaafi tez hai par har question par extra lists lagti hain.

### Optimal

Bada number kabhi chhote number se tank ke zyada paas nahi hota. To bade number ko aadha karo aur 1 pipe gino. Har move se pehle check karo ki dono joints twins hain ya nahi; hain to 1 jodo aur ruk jao. Har question me lagbhag 30 moves se zyada nahi.

## Code likho

Input padho, `fewestPipes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pipe-joints-with-twin-bypass-run]]

Time complexity O(q · log v) hai aur extra space O(1) hai.

Aam galti: har route se 1 ghata dena. Jab ek joint doosre ke upar ho, to route kabhi split nahi hota aur bypass kaam nahi aati.

**Siblings ke beech ka shortcut sirf meeting point par matter karta hai.**
