## Samasya

**Quilt ke ek hi rang wale square blocks gino.**

```text
Input   Output
2 3     7
rrb
rrb
```

Chhe akele patches square hain. Baayein wala 2 by 2 block poora `r` hai, to ek aur judta hai. Doosre block me `b` hai. Jawab 7.

## Samasya samjho

- Piece square hota hai: utni hi rows aur utne hi columns, saath-saath.
- Koi bhi rang chalega, bas poora piece usi rang ka ho.
- Ek doosre par chadhe pieces bhi saare gine jaate hain.

> **Note:** Akela patch pehle se plain square hai, to jawab `n * m` se kam kabhi nahi hota.

## Hal tak pahuncho

### Example 1: doosre rang wala ek kona

Rows `tt` aur `ct` lo. Neeche-daayein patch `t` hai, par uska baayaan padosi `c` hai, to wahan sirf akela patch khatam hota hai. Chaaron patches 1-1 dete hain, aur jawab 4 hai.

**Kyun ye example?** Ek alag padosi bada square rokne ke liye kaafi hai, isliye teeno padosi matter karte hain.

### Brute force

Har kona aur har size try karo, aur andar ke saare patches dekho. 500 by 500 ke plain quilt ke liye ye arbon checks hain, bahut slow.

### Optimal

Har square ko uske neeche-daayein patch par gino. Agar wahan khatam hone wale sabse bade plain square ki side `s` hai, to size 1 se `s` tak sab wahin khatam hote hain, to ye patch `s` jodta hai. Side 2 ya zyada ke liye baayein, upar aur diagonal patches ka rang same hona chahiye. Tab `s`, 1 plus un teeno patches ki sides me sabse chhoti hai. Sirf upar wali row chahiye, to do arrays kaafi hain.

## Code likho

Input padho, `countSquares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:quilt-single-colour-squares-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: bina rang milaaye sirf padosi ki side dekhna. Har patch ki side kam se kam 1 hoti hai, chahe uska rang alag ho.

**Saare squares ginne ke liye har cell ki sabse badi square side jodo.**
