## Samasya

**Best word se jude floor ke upar ke words gino, aur wo sabse kam temperature nikaalo jo kaafi words ko andar aane de.**

```text
Input                 Output
1                     2 0.621335
4 3                   4 1.864005
3.00 1.00 2.00 0.00   1 -1.000000
1.00 0.200 2
2.00 0.200 4
0.50 1.000 2
```

Best score 3 se dooriyan 0, 1, 2 aur 3 hain. Floor 0.2 aur temperature 1 par word 1.609 tak neeche ho sakta hai, isliye 2 words bachte hain; doosra word temperature 1 / 1.609 = 0.621 se andar aata hai.

## Samasya samjho

- Floor best chance ke saath chalta hai: pakka model kam words rakhta hai, kachcha model zyada.
- Floor 1 sirf un words ko aane deta hai jinka score best ke barabar hai.
- `0` ka matlab har temperature theek hai; `-1` ka matlab koi bhi nahi.

> **Note:** Zyada temperature chances ko barabar karta hai, isliye temperature badhne par bache words ki ginti kabhi nahi ghatti.

## Hal tak pahuncho

### Example 1: teen words aur floor 0.1

Scores 4, 3 aur 1 temperature 1 par chances 0.705, 0.260 aur 0.035 dete hain. Floor 0.071 hai, isliye do words bachte hain. Teesra word best se 3 neeche hai aur `ln(10)` 2.303 hai, isliye wo temperature 3 / 2.303 = 1.303 se andar aata hai.

**Kyun ye example?** 1.303 par teesra chance best ka dasvaan hissa hai, yaani theek floor par.

### Brute force

Har setting ke liye saare chances nikaalo aur temperature ko aadha karte hue dhoondho. 50,000 words aur 20,000 settings par sirf ek baar ginna hi ek billion steps hai.

### Optimal

Rule ko best chance se bhaag do. Sum kat jaata hai aur `exp((s - best) / T) >= m` bachta hai. Logarithm se `best - s <= T * ln(1/m)` milta hai. Dooriyan ek baar sort karo; binary search unhe ginti hai jo pahunch mein hain. Doosre jawab ke liye `need` number wale word ki doori ko `ln(1/m)` se bhaag do. Doori 0 ho to 0; floor 1 ho aur doori badi ho to -1.

## Code likho

Input padho, `floor_survivors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: Chance ko seedha `m` se compare karna. Bahut words hon to har chance chhota hota hai, aur best word bhi bahar ho sakta hai.

**Jab rule do softmax chances ko compare kare, to sum gayab ho jaata hai aur sirf scores ka farq bachta hai.**
