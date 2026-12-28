## Samasya

**Bhare hue cards se alag rakhe stars ka andaza itna kareeb lagao ki root mean squared error bar ke neeche rahe.**

```text
Input                 Output
1041 4 4 10 3 0.518   1.2887
3 2 3                 1.0887
1 3 3                 3.4486
1 2 4.5
0 0 2.5
1 0 3.5
0 2 3
3 0 3
1 1 1.5
2 3 4
2 1 1.5
3 1
0 1
2 0
```

Member 3 aur film 1 ka andaza average 2.95, member ke −0.30 aur film ke −1.36 ka jod hai, yaani 1.2887.

## Samasya samjho

- Bar us se upar hai jahan ye saral model pahunchta hai, aur us se neeche jahan sirf average ya sirf film ka average pahunchta hai.
- Jis member ya film ka card nahi uska hissa 0 hai, isliye baaki hisse andaza sambhalte hain.
- Andaze 1 se 5 tak kaate jaate hain, kyunki asli star bahar nahi hota.

> **Note:** Har rating model isi baseline se shuru hota hai. Pasand baad mein aati hai: pasand ke model ko sirf wo samjhana hai jo ye teen hisse chhod dete hain.

## Hal tak pahuncho

### Example 1: do members, do films

Sakht S ne film X ko 3 diya. Dildaar G ne X ko 5 aur Y ko 4 diya. Average 4 hai. Seedhe stars par S isse 1 neeche hai aur Y theek isi par, isliye S aur Y ka andaza 3 hota. Par X par dono members mein 2 ka farq hai, isliye S ko Y par lagbhag 4 − 2 = 2 dena chahiye. Bina damping ke chakkar 2 par rukte hain; damping 0.5 par 2.94 rehta hai, kyunki teen cards kam saboot hain.

**Kyun ye example?** S aur G sirf ek film par mile, aur wahi ek mulaqat unhe compare karne ke liye kaafi hai.

### Brute force

Har hissa us bache hue ka damped average hai jo baaki chhodte hain, yaani linear equations ka set. 2,500 unknowns par elimination 5 billion se zyada steps hai.

### Optimal

Wahi equations chakkar lagakar solve karo. Members ke hisse fix hon to har film ka hissa uske bache hue ka sum hai, ginti plus 0.5 se divide; `np.bincount` weights ke saath saari films ek baar mein karta hai. Phir members karo. Kuch das chakkar kaafi hain, aur ek chakkar mein sirf `n` steps lagte hain.

## Code likho

Input padho, `guess_stars` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds · (n + members + films)) hai aur extra space O(n + members + films) hai.

Aam galti: Dono hisse seedhe stars par naapna. Sakht members achhi films chunein to dono galtiyan dikhne wale cards mein ek doosre ko chhupa leti hain aur andazon mein saamne aati hain.

**Har taraf ko us par naapo jo doosri taraf chhod deti hai.**
