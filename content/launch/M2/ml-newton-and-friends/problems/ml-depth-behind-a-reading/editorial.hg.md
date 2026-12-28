## Samasya

**Tangent par chal kar har reading ke peeche ki gehraai dhoondho, aur jab tangent par bharosa na ho to chhote hote interval ka beech lo.**

```text
Input         Output
1             1.500000000 2.500000000
2 2 1 0 4 1   0 1
0 0 1
2 9
```

1 par tangent reading 2 ke liye 1.5 par le jaata hai. Reading 9 ke liye wo 5 par jaata hai, 1 se 4 ke bahar, isliye wo khoj beech 2.5 leti hai.

## Samasya samjho

- Har reading ke apne sire, apni gehraai aur apni ginti hai.
- Pehle interval chhota hota hai, phir tangent ko parkha jaata hai.
- Poori ho chuki khoj wahin rehti hai, aur halvings nahi jodti.

> **Note:** Jawab ke paas tangent har step mein sahi digits ki ginti lagbhag double karta hai, jabki halving lagbhag teen steps mein ek digit jeetti hai.

## Hal tak pahuncho

### Example 1: ek girta hua curve

p(x) = 9 - x ka square lo, 0 se 4 tak, shuru 1, reading 0. Miss gehraai 1 par 8 hai aur neeche ke sire par 9, isliye 1 naya neeche ka sira hai. Slope -2 hai aur tangent 5 par jaata hai, bahar. 1 aur 4 ka beech 2.5 hai, ek halving. Wahan miss 2.75 hai, slope -5 hai aur tangent 3.05 par jaata hai.

**Kyun ye example?** Isme girta hua curve, ek halving aur phir ek achha tangent dikhta hai.

### Brute force

Python loop mein ek ke baad ek khoj. Zyada tar khoj paanch se das steps mein khatam ho jaati hain, isliye 30,000 readings chal jaati hain, par das lakh readings mein bahut seconds lagenge.

### Optimal

Sire, gehraaiyan aur halvings arrays mein rakho. Har step mein saari miss nikaalo, `np.where` se har chalti khoj ka ek sira hilao, saari tangent wali gehraaiyan nikaalo, aur true/false array se tangent ya beech chuno. Jawab hamesha siron ke beech rehta hai, kyunki wahan miss ke signs hamesha ulte hote hain.

## Code likho

Input padho, `depths_for` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · steps · m) hai aur extra space O(n) hai.

Aam galti: Negative miss ka matlab "aur gehre jao" samajhna. Ye sirf chadhte curve ke liye sahi hai; neeche ke sire ke sign se milao.

**Tangent ko daudne do, par sirf baad ke andar.**
