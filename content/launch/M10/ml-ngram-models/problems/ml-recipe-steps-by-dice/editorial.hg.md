## Samasya

**Diye gaye paason se count table mein chalo aur shabd likhte jao jab tak ant na chuna jaaye ya row bhar na jaaye.**

```text
Input                                         Output
1                                             0 1 -1 -1
2 2 4                                         1 0 1 0
0 3 1
2 0 2
3 1 0
0.25000000 0.50000000 0.75000000 0.12500000
0.87500000 0.25000000 0.12500000 0.37500000
```

Step 1 shabd 0, phir shabd 1, phir ant par jaata hai, isliye do jagah `-1` rehti hain. Step 2 ke chaaron paase shabdon mein lagte hain.

## Samasya samjho

- Row `V` se step shuru hota hai; column `V` par khatam.
- Step 1 ka chautha paasa phenk diya jaata hai.
- Sum 0 wali row step ko khatam karti hai, bina paase ke.

> **Note:** Poore running counts ko $u \cdot T$ se milane par rounded shares jodne nahi padte.

## Hal tak pahuncho

### Example 1: ek row, teen paase

Row `2 0 6 0` hai, to $T = 8$ aur running sums `2 2 8 8` hain. Paasa 0.125 deta hai 1: 1 se bada pehla sum column 0 hai. Paasa 0.25 deta hai 2: sum 2 bada nahi hai, isliye aage column 2 par. Paasa 0.875 deta hai 7: phir column 2.

**Kyun ye example?** Paasa 0.25 theek kaat par girta hai, jahan niyam se farq padta hai.

### Brute force

Har paase ke liye row ke counts baayein se dobara jodo. Ye sahi hai, par wahi sums hazaaron baar bante hain.

### Optimal

Saari rows ke running sums ek baar banao. Har khule step ki abhi ki row yaad rakho. Jagah `s` par un rows ke sums ek saath lo, har step ke apne target se milao aur pehla `True` dhoondho. Jinhone ant chuna, ya jo khaali row mein khade hain, wo group se nikal jaate hain.

## Code likho

Input padho, `roll_steps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * L * V) hai aur extra space O(n * V + V^2) hai.

Aam galti: "Bada ya barabar" lagana. Tab paasa 0 column 0 chun leta hai chahe uska count 0 ho, yaani aisa shabd jo wahan kabhi aaya hi nahi.

**Paasa chhadi par ek jagah hai, aur har shabd ka tukda uske count jitna lamba hai.**
