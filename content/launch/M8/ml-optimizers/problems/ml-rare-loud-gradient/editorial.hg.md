## Samasya

**Do trainers ko unhi gradients par chalao, ek jiska rate phir badh sakta hai aur ek jiska nahi, aur napo ki har ek ne kitna khoya.**

```text
Input                            Output
1                                0.26105848 0.14768134 4.30494269 4.30494269
2 3 -1 1 0.5 0 0.25 0.00000001   -1.00000000 -1.00000000 2.82890170 2.82890170
4 1 3 2 0
1 3 1 0 0.5
```

Run 1 mein bada gradient 4 step 2 par aata hai. Step 3 par plain walker phir se lamba step leta hai, 0.2566, jabki careful sirf 0.1432 chalta hai.

## Samasya samjho

- Step ka loss chalne se pehle wale point par hota hai.
- Dono walkers do averages baant lete hain; sirf rate alag hai.
- Sabse achha fixed point range ka ek sira hai, kyunki losses ka sum x mein seedhi line hai.

> **Note:** Gradient ke size se bhaag dene par har step lagbhag barabar lamba ho jaata hai. Tab bada gradient bas ek step ginta hai, aur kuch chhote use hara dete hain.

## Hal tak pahuncho

### Example 1: teen steps haath se

b1 = 0, b2 = 0.5, lr = 1, eps lagbhag 0 lo. Gradients 4, -1, -1. Averages v 8, 4.5, 2.75 hain, isliye plain rates 0.354, 0.471, 0.603 hain: badhte hue. Careful rate 0.354 par hi rehta hai.

**Kyun ye example?** Plain rate theek tab badhta hai jab chhote gradients, jo kul milakar galat hain, chala rahe hote hain.

### Brute force

Har run ko Python mein akela chalao. 10,000 runs aur 2,000 steps par ye dheeme loop ke twenty million chakkar hain.

### Optimal

v badhta hai to rate girta hai, isliye ab tak ka sabse chhota rate ab tak ke sabse bade v ka hai: ek extra array use rakh leta hai. Range ki wajah se har step pichhle par nirbhar hai, isliye steps ka loop rehta hai. Par runs alag alag hain, isliye har line saare runs par ek saath chalti hai: `where` gradient chunta hai, aur averages, maximum aur dono moves array operations hain.

## Code likho

Input padho, `two_walkers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(R T) hai aur extra space O(R) hai.

Aam galti: Maximum ko wapas v mein likh dena. Tab agla average maximum se shuru hokar wahan se ghatta hai, aur dono walkers badal jaate hain.

**Sabse bada average fading wale ke bagal mein rakho, uski jagah kabhi nahi.**
