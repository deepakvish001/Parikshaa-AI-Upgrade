## Samasya

**Plain objects se types ka parivaar kaise banayein, parent tak call ke saath?**

```text
Input                 Output
5                     17
type Box Kite add 5   red.pro
make red Box 10 red
fly red 2
sign Box pro
title red
```

Kite `red` ka apna `fly` nahi hai, isliye `Box.fly` milta hai. Wo `Box` ke upar wale method se poochta hai, 12 paata hai aur 5 jodta hai. Baad wala sign chalta hai kyunki kite use call ke waqt hi dhoondti hai.

## Samasya samjho

- Type ek object hai; uska parent uska prototype hai.
- Methods call ke waqt dhoonde jaate hain, copy nahi hote.
- Parent call mein `this` wahi kite rehti hai.

> **Note:** "upar" us type se gina jaata hai jisme method hai, kite se kabhi nahi.

## Hal tak pahuncho

### Example 1: teen levels

`Kite` lo, phir `add 2` wala `P`, phir `mul 4` wala `Q`, aur `Q` se length 3 ki kite. Hawa 1 par `Q` `Q` ke upar poochta hai aur `P` par aata hai; `P` `P` ke upar poochta hai aur base par aata hai, jo 4 deta hai. Phir `P` 6 deta hai aur `Q` 24.

**Kyun ye example?** har kadam theek ek level chadhta hai, isliye ant hota hai.

### Brute force

Parent naamon ki table rakho aur har call par haath se chalo. Sahi hai, par jo engine prototypes se karta hai wahi dobara banta hai.

### Optimal

`extend` aur `make` ek hi chaal hain: jodne ke liye `Object.create`, phir apni properties ke liye `Object.assign`. `superCall` `name` ko `Object.getPrototypeOf(home)` se padhta hai, jo zaroorat ho to aur upar dhoondta hai, aur use `self` par apply karta hai.

## Code likho

Input padho, `superCall` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * d) hai aur extra space O(q) hai.

Aam galti: kite ke parent ka parent lena, jisse beech wala method khud ko hi paata hai aur stack bhar jaata hai.

**Dhoondo `home` se, chalao `self` par.**
