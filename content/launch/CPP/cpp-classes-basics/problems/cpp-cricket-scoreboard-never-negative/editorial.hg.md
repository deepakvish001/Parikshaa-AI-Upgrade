## Samasya

**Kaunsi class team ka total rakhti hai jise koi change zero se neeche nahi le ja sakta?**

```text
Input   Output
4       OK 6
1 6     OK 4
2 4     NO 6
1 -10   OK 0
1 -6    0 4 1 0
```

Team 1 ke paas 6 hain, isliye 10 lena refuse hota hai aur gina jaata hai. 6 lene par poora 0 bachta hai, jo allowed hai. Team 2 ke apne 4 bane rehte hain.

## Samasya samjho

- `NO` ka matlab hai total bilkul nahi hila.
- Har team alag object hai, apna total aur apni refusal count ke saath.

> **Note:** zero tak pahunchna allowed hai; sirf zero se neeche jaana mana hai.

## Hal tak pahuncho

### Example 1: bahut bada correction

Scoreboard ko `+3`, phir `-5`, phir `-3` milta hai. Pehle se total 3 hota hai. `-5` par naya total `-2` hota, isliye refuse: total 3 hi rehta hai aur refusal count 1 ho jaati hai. `-3` par naya total 0 hai, isliye accept.

**Kyun ye example?** rule ke dono taraf dikhte hain, zero se neeche refuse aur khud zero allowed.

### Brute force

Har accepted change ki list rakho aur total chahiye to poori list jodo. 1000 changes par lagbhag paanch lakh jod, yahan chalta hai par bekaar mehnat hai.

### Optimal

`total` aur refusal count ko private members rakho. Ek private helper batata hai ki `total + delta` negative to nahi. `change` pehle usse poochta hai, phir jodta hai. Class ke bahar ka code total tak pahunch hi nahi sakta, isliye rule toot nahi sakta. Dono objects ke apne apne members hain.

## Code likho

Ek `Scoreboard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: change bahut bada ho to total zero kar dena. Statement kehta hai refuse hua change kuch nahi karta.

**Private data aur check karne wale methods se rule har jagah sahi rehta hai.**
