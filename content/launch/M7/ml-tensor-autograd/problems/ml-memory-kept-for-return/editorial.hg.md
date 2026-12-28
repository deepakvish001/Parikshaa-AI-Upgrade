## Samasya

**Recorded program ko jaate aur aate khelo, aur nikaalo ki mod par kya rakha hai aur kisi pal ki sabse badi memory kitni hai.**

```text
Input        Output
1            12 50
5            3
leaf 2 3
data 4 2
matmul 1 0
tanh 2
sum 3
```

Sirf line 3 rakhi hai, 12 numbers. Sabse bada pal tanh ka push hai, jahan uska slope aur line 2 ka slope dono maujood hain.

## Samasya samjho

- Bill numbers ginta hai, bytes nahi.
- Juda hua result kisi cheez ke hatne se pehle gina jaata hai.
- Data ko slope nahi milta, isliye product mein uska saathi ja sakta hai.

> **Note:** Peak aksar mod ke theek baad hota hai: rakha hua sab abhi wahin hai aur pehle slopes aa chuke hain.

## Hal tak pahuncho

### Example 1: square, phir sum

`leaf 4`, `square 0`, `sum 1` lo. Leaf mein 4 hain. Square judta hai, 8. Uske push ko leaf chahiye, line 1 nahi. Sum judta hai, 9, aur phir dono results hat jaate hain: 4, kuch rakha nahi. Sum ka slope judta hai, 5; line 1 ka slope, 9; sum ka hatta hai, 8; leaf ka slope judta hai, 12; line 1 ka hatta hai, 8. Peak 12 hai.

**Kyun ye example?** Yahan kuch alag se nahi rakha, phir bhi akele slopes peak tay karte hain.

### Brute force

Har pal har sheet se dobara poochho ki aage ki line ya push ko wo chahiye ya nahi. 20,000 lines par ye 800 million sawaal hain.

### Optimal

Ek baar aage chalne se pata chalta hai kaun seekhta hai, ek baar peeche chalne se kaun result ka hissa hai: dono milkar push dete hain. Har sheet ke liye intezaar karte push gino aur uska aakhri istemaal likho. Phir chalte total ke saath ek baar jaana aur ek baar aana kaafi hai, kyunki har sheet ek baar judti hai aur ek baar hatti hai.

## Code likho

Input padho, `memory_bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Tanh ka input rakhna. Uska slope $1 - y^2$ hai, jahan $y$ result hai, isliye input ja sakta hai.

**Array kisi aage ki line ke liye rehta hai ya kisi intezaar karte push ke liye, aur kisi wajah se nahi.**
