## Samasya

**Parchi ke liye left se right `+` kya print karta hai, asli total kya hai, aur result text kahan bana, ye nikalo.**

```text
Input           Output
2               3051 36 3
[10,20,"5",1]   9 9 0
[4,5]
```

Pehli parchi mein `10` aur `20` judkar `30` hote hain. String `"5"` result ko `"305"` bana deti hai, aur `1` uske baad chipakta hai. Asli total `36` hai.

## Samasya samjho

- `+` tabhi jodta hai jab dono side number hon.
- Result ek baar string ban gaya to string hi rehta hai.
- Asli total ke liye har string ko pehle number banana padta hai.

> **Note:** `"007"` text mein apne zeros rakhta hai, par total mein `7` ginta hai.

## Hal tak pahuncho

### Example 1: mili juli parchi

`[6, 1, "2", 2]` lo. Pehle do numbers hain, to running result `7` hai. Entry `3` string `"2"` hai, to result `"72"` ban jaata hai aur position `3` hai. Aakhri entry chipakti hai: `"722"`. Numbers ki tarah total `6 + 1 + 2 + 2 = 11` hai.

**Kyun ye example?** ek hi parchi do bilkul alag jawab deti hai, aur dono chahiye.

### Brute force

Pehli string haath se dhoondo, usse pehle ke numbers jodo, phir baaki ko text ki tarah jodo. Jawab sahi aata hai, par jab pehli entry hi string ho us case ko alag sochna padta hai.

### Optimal

JavaScript se wahi karwao jo machine karti hai: `shown = shown + next` rakho aur har step ke baad `typeof shown` dekho. Pehli baar `string` ho to position yaad rakho. Total ke liye doosra variable rakho aur usme `Number(next)` jodo, taaki strings ke digits number gine jaayein. Parchi par ek chakkar kaafi hai.

## Code likho

Input padho, `audit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `""` se shuru karna, jisse har parchi text ban jaati hai, ya sab entries join kar dena, jo bhool jaata hai ki shuru ke numbers judte hain.

**Ek side text hote hi `+` chipkaata hai, aur entries ka order tay karta hai ki usse pehle kya juda.**
