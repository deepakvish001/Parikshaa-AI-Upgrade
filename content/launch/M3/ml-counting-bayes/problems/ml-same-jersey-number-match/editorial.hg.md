## Samasya

**`d` numbers mein se `n` players ne jo likha, usme kam se kam do ka number ek ho, iska chance nikalo, aur us chance se 1 ko divide karke bhi do.**

```text
Input   Output
3       0.100000000 10.000000
2 10    0.280000000 3.571429
3 10    1.000000000 1.000000
5 4
```

3 players aur 10 numbers mein doosra player pehle se 0.9 chance se alag hai aur teesra dono se 0.8 se. Sab alag hone ka chance 0.72 hai, isliye match ka chance 0.28, yaani kareeb 3.57 camps mein ek.

## Samasya samjho

- Har number ka chance barabar hai aur players ek doosre ka number nahi dekhte.
- Kinhi bhi do players ka match gina jaata hai.
- Players numbers se zyada hon to match pakka hai.

> **Note:** Jodiyon ki ginti `n` ke square ki tarah badhti hai, isliye match logon ki ummeed se bahut pehle aam ho jaate hain.

## Hal tak pahuncho

### Example 1: mohalle ki team

4 players aur 8 numbers lo. Bachne ke chance 7/8, 6/8 aur 5/8 hain. Inka product 210/512 = 0.410 hai. Match ka chance 0.590 hai, yaani kareeb 1.7 camps mein ek.

**Kyun ye example?** Isse dikhta hai ki aadhe numbers khaali rehne par bhi aadhe se zyada camps mein match hota hai.

### Brute force

Player by player exact fractions multiply karo. Jawab sahi hai, par 200,000 players par whole numbers mein lakhon digits aa jaate hain.

### Optimal

Sab alag hona ginna aasaan hai: `i` numbers use hone ke baad aane wala player `1 - i/d` chance se bachta hai. In chances ke logs `log1p` se jodo, jo chhote steps par sahi rehta hai. Phir `-expm1(sum)` hi match ka chance hai, bina do lagbhag barabar numbers ko ghataye.

## Code likho

Input padho, `shared_jersey` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `1 - product` likhna. `d` jab $10^{15}$ ke paas ho to product 1 ke bagal ki value par round ho jaata hai aur jawab bekaar hota hai.

**Ulta gino, aur chhote farq ko shuru se ant tak chhota hi rakho.**
