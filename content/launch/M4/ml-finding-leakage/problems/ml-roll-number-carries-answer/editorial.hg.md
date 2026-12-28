## Samasya

**Pahiye ka wo naap dhoondho jiske remainder wing ke baare mein sabse zyada batate hain, jab har student ka andaza doosron se lage.**

```text
Input               Output
1                   3 1.000000 0.666667
6 4
10 11 12 13 14 15
1 0 0 1 0 0
```

m = 3 par har group ek hi wing ka joda hai, isliye chhe ke chhe andaze sahi hain. Plain andaza hamesha wing 0 hai aur 6 mein se 4 par sahi hai.

## Samasya samjho

- Student apne liye kabhi vote nahi deta.
- Akele student ka koi andaza nahi aur wo galat gina jaata hai, chahe uski wing 0 ho.
- Barabari do jagah ho sakti hai: wings mein, aur m ki values mein. Dono baar chhota number jeetta hai.

> **Note:** Sabse achhe aur plain share ka farq hi chetavni hai: roll number ko kuch nahi batana chahiye.

## Hal tak pahuncho

### Example 1: ek pahiya haath se

Roll 1, 4, 7, 2, wings 0, 0, 1, 1 aur m = 3. Remainder 1 mein teen students hain, wings 0, 0, 1. Roll 1 ke liye baaki 0 aur 1 hain, barabari, to andaza 0: sahi. Roll 4 bhi waisa hi hai. Roll 7 ko 0 aur 0 dikhte hain: galat. Roll 2 akela hai: galat. Share 2 / 4 = 0.5 hai.

**Kyun ye example?** Isme ek chhoti si table mein barabari, haara hua vote aur akela student teeno hain.

### Brute force

Har m ke liye har student ko har doosre se milao. 60,000 students aur m ki 499 values par ye kisi bhi time limit se bahut bahar hai.

### Optimal

Andaza sirf group mein wings ki ginti par tika hai. Har student ko ek khaana number do, remainder guna wings ki ginti plus wing, aur saare khaane ek baar mein gino. Ek khaane ke students ko wahi baaki log dikhte hain, isliye ek hi baar tay karo: khaane se 1 ghatao aur dekho ki uski wing ab bhi row mein jeetti hai aur khaali nahi hai. Phir poora khaana jod do.

## Code likho

Input padho, `best_wheel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(top * (n + top)) hai aur extra space O(n + top) hai.

Aam galti: Student ko apne liye vote dene dena. Bade m par lagbhag sab akele hain, isliye share 1 tak chadh jaata hai aur sabse bada m jeet jaata hai, jabki usne kuch seekha hi nahi.

**Group ko uske baaki logon se parkho, aur ID ko uske remainder jo batate hain us se.**
