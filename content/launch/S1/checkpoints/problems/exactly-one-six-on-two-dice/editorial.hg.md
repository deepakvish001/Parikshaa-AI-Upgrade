## Samasya

**Batao ki do dice ke throw ko star milta hai ya nahi.**

```text
Input   Output
6 2     STAR
```

Dice par 6 aur 2 hain. Inme sirf ek 6 hai, to jawab STAR hai.

## Samasya samjho

- `a` aur `b` dono faces hain.
- Jeetne ke do alag tareeke hain, aur ek hi kaafi hai.
- Do chhakke dono me se koi tareeka nahi dete.

> **Note:** "Sirf ek" dhyan se padho. Ye "kam se kam ek" jaisa nahi hai.

## Hal tak pahuncho

### Example 1: kuch throws

3 aur 4 par koi chhakka nahi, par jod 7 hai, to STAR. 6 aur 6 par dono chhakke hain aur jod 12, to NO. 2 aur 3 par koi chhakka nahi aur jod 5, to NO.

**Kyun ye example?** In throws me jod se ek jeet aur haar ke do tareeke dikhte hain.

### Brute force

Dono values list me rakho, chhakke gino, aur ginti 1 ya jod 7 check karo. Ye sahi aur chhota hai, par logic chhup jaata hai.

### Optimal

Har die ke liye ek boolean banao: kya wo chhakka hai? Ye tabhi alag hote hain jab sirf ek chhakka ho. Ise jod wale test se `or` se jodo. Poori condition sach ho to STAR print karo, warna NO.

## Code likho

Input padho, `isLucky` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exactly-one-six-on-two-dice-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: `a == 6 or b == 6` likhna, jo do chhakke bhi maan leta hai.

**Sirf ek ka matlab hai dono truth values alag hain.**
