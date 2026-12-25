## Samasya

**Board repaint ka kam se kam kharcha aur us kharche wale plans ki ginti nikalo.**

```text
Input   Output
chaat   1 2
chat
```

`chaat` ek khurachne se `chat` banta hai, aur dono `a` me se koi bhi ho sakta hai. To jawab `1 2` hai.

## Samasya samjho

- Plan ye hai ki kaunsa letter kisse juda.
- Rakhe letters muft, baaki sab 1 ka.
- Ginti modulo `1000000007` li jaati hai.

> **Note:** Barabar letters ka judna zaroori nahi; same kharche wala doosra plan use chhod sakta hai.

## Hal tak pahuncho

### Example 1: ek dohraya hua letter

`aa` se `a` lo. Ek khurachna chahiye. Pehla `a` khurach kar doosra rakhna, ya ulta, yaani 2 plans. Repaint yahan kabhi kaam ka nahi.

**Kyun ye example?** Isse dikhta hai ki same kharcha aur same nateeja alag jodiyon se aa sakta hai.

### Brute force

Chaalon ki har chain chalo aur sasti wali gino. 1000 letters par chains itni hain ki koi nahi ghoom sakta.

### Optimal

Kharche ki table aam tareeke se bharo. Saath me tareekon ki ginti rakho. Har cell par diagonal, upar aur baayein wale cell dekho, chaal ka daam jodo, aur sabse chhota lo. Us tak pahunchne wale saare padosiyon ki ginti jodo. Khaali shabd wale kinaron par ek tareeka hai.

## Code likho

Input padho, `repairPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:signboard-cheapest-repair-plan-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: aakhri letters barabar hone par baaki chaalein chhod dena.

**Best jawabon ko ginna ho to doosri table saath rakho aur har barabari par jodo.**
