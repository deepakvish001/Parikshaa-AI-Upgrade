## Samasya

**Inspector ka loss, nakalchi ke dono losses aur har nakal ke score par un dono ke slopes nikalo, bina overflow ke.**

```text
Input                   Output
1                       1.121150 -0.711112 1.044446
2 3                     -0.166667 -0.039734 -0.243686
2.0000 0.0000           -0.166667 -0.293599 -0.089647
0.0000 -2.0000 1.0000
```

Teeno nakal ke bharose 0.5, 0.119203 aur 0.731059 hain. Loss A ke slopes yahi bharose hain, minus sign ke saath aur 3 se divide; loss B mein ek minus bharosa lagta hai.

## Samasya samjho

- Score koi bhi real number hai; bharosa uska sigmoid hai.
- Slope ki har nakal ke liye ek value hai, aur har ek mein mean ka 1/m hai.
- Dono slopes kabhi positive nahi hote: nakal ka score badhne par dono losses girte hain.

> **Note:** Dono losses disha par ek mat hain aur taakat mein alag hain. Doosre loss ka poora kaaran yahi hai.

## Hal tak pahuncho

### Example 1: mez par do nakal

Do nakal lo jinke scores 0 aur -4 hain. Bharose 0.5 aur 0.017986 hain. Loss A ke slopes -0.25 aur -0.008993 hain; loss B ke -0.25 aur -0.491007. Kharab nakal ko loss A se lagbhag koi dhakka nahi milta aur loss B se sabse tez dhakka milta hai.

**Kyun ye example?** Doosri nakal ko hi sudharna hai, isliye farq turant dikhta hai.

### Brute force

Scores par loop chalao, positive ke liye ek surakshit formula aur negative ke liye doosra. Ye sahi hai; neeche wale tareeke mein dono signs ke liye ek hi formula hai.

### Optimal

`-log sigmoid(s)` ko `log(1 + e^(-s))` likho aur `log(1 - sigmoid(s))` ko `-log(1 + e^s)`. NumPy ka `logaddexp(0, x)` har x ke liye `log(1 + e^x)` deta hai, kyunki wo bade exponent ko pehle bahar nikaal leta hai. `log(1 + e^x)` ka slope x ka sigmoid hai. Isliye loss A ka slope `-sigmoid(f) / m` hai aur loss B ka `-sigmoid(-f) / m`.

## Code likho

Input padho, `forger_losses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: Pehle bharosa nikaalna. Score 40 par bharosa theek 1 ban kar store hota hai, ek minus wo 0 hai, aur logarithm minus infinity.

**Scores ko sambhal kar rakho aur bane hue sigmoid ka logarithm kabhi mat lo.**
