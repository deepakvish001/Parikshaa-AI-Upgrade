## Samasya

**Har teacher ko do choices me se alag slot do, aur extra paisa kam se kam ho.**

```text
Input   Output
5 6     5
1 2 5
3 2 4
3 4 2
5 6 3
5 6 7
```

Slot 1 se 4 wali chain sabse sasti tab hai jab slot 2 khaali ho, cost 2. Slot 5 aur 6 wale do teachers kam se kam 3 lete hain, to jawab 5 hai.

## Samasya samjho

- Har slot ko point aur har teacher ko uske do choices ke beech ki line maano. Slot dene ka matlab hai line apna ek sira leti hai.
- Ek point ko sirf ek line le sakti hai.
- Graph ke alag hisse ek doosre par asar nahi karte, to unki cost jud jaati hai.

> **Note:** Jis hisse me lines points se zyada hain wo kabhi nahi chalega, to jawab -1 hai.

## Hal tak pahuncho

### Example 1: ek ring jise ghumana padta hai

Slots 1, 2, 3 lo, teachers 1 se 2 (100), 2 se 3 (100) aur 3 se 1 (0). Ring ke do tareeke hain. Ek me sabko pehla choice milta hai aur cost 0 hai. Doosre me 200. Hum 0 lete hain.

**Kyun ye example?** Ring me koi slot khaali nahi rehta, to sirf do jawab bante hain, aur dono check karne padte hain.

### Brute force

Har teacher ke dono choices try karo. 40000 teachers par ye kisi bhi limit se bahut aage hai.

### Optimal

Har hisse par ek baar chalo aur chalne wala tree rakho. Jo line tree me nahi wo extra hai, aur do extra matlab -1. Pehla point khaali ho to har tree line apna child sira leti hai. Khaali jagah parent se child par le jaane me sirf wahi ek line badalti hai, to har nayi cost O(1) me milti hai. Tree me sabse chhoti cost lo. Ek extra line `(x, y)` ho to ya wo `x` leti hai, yaani tree me `x` khaali hai, ya `y`. Dono compare karo.

## Code likho

Input padho, `cheapestDuty` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exam-duty-slots-two-choices-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: total ko 32-bit number me rakhna, ya maan lena ki tree ka pehla point hi khaali chhodna sabse achha hai.

**Do cheezon me se chunna ek edge hai, aur phir har hisse ki shape sab bata deti hai.**
