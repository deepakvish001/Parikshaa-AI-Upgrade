## Samasya

**Katori mein weights ko neeche jaate dekho jab har step pichhli velocity ka ek hissa rakhta hai, aur har position return karo.**

```text
Input         Output
2             10.00000000 -4.00000000
2 3 0.1 0.5   9.00000000 -2.00000000
10.0 -4.0     7.60000000 0.00000000
1.0 5.0       6.14000000 1.00000000
1 2 0.5 0.8   8.00000000
8             4.00000000
1.0           -1.20000000
```

Case 1 mein doosre weight ki velocity -20, phir -20, phir -10 hai, isliye wo -4 se -2, 0 aur 1 par jaata hai. Wo sabse neeche se aage nikalta hai kyunki wahan uski speed zero nahi hai.

## Samasya samjho

- Raaste mein steps se ek row zyada hoti hai, kyunki start row 0 hai.
- Velocity 0 se shuru hoti hai, isliye pehla step plain gradient step hai.
- Har coordinate ki apni dhalaan aur apni velocity hai.

> **Note:** Kuch kitaabein gradient ko `1 - keep` se multiply karti hain. Usse sirf rate ka scale badalta hai, par numbers alag aate hain, isliye hamesha dekho ki library kaunsa form use karti hai.

## Hal tak pahuncho

### Example 1: halki dhalaan par ek weight

Start 20, dhalaan 1, `lr` 0.1, `keep` 0.5. Gradient 20, velocity 20, weight 18. Gradient 18, velocity 10 + 18 = 28, weight 15.2. Plain step sirf 16.2 tak pahunchta.

**Kyun ye example?** Dhakke ek hi taraf hain, isliye doosra step pehle se lamba hai.

### Brute force

Har coordinate ko alag se plain numbers ke saath chalao. Steps ki ginti wahi hai, bas Python mein dheema hai kyunki har number ek ek karke chalta hai.

### Optimal

Agli position pichhli par tiki hai, isliye steps ka loop rehna zaroori hai. Uske andar saare coordinates ek saath chalte hain: ek line gradient ki, ek velocity ki, ek nayi row ki. Pehle se bani float table mein likhne se start surakshit rehta hai aur ek hi array baar baar store nahi hota.

## Code likho

Input padho, `ride_down` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps * d) hai aur extra space O(steps * d) hai.

Aam galti: `w` ko list mein jodna aur saath hi use `-=` se wahin badalna. Tab list ki har entry wahi ek array hai, aur saari rows aakhri position dikhati hain.

**Momentum ek extra array hai jo ek taraf ke dhakke jodta hai aur ulte dhakke kaat deta hai.**
