## Samasya

**Har metric ke liye sabse chhota level kya hai jis par har rule use win kehta hai?**

```text
Input                     Output
1                         0.084000000 0.020000000 0.400000000 0.084000000
4                         0.040000000 0.020000000 0.400000000 0.040000000
0.030 0.005 0.400 0.028
```

Rule H mein 0.030 ko akele 0.06 chahiye, par usse pehle 0.028 hai jise 0.084 chahiye, isliye dono 0.084 tak rukte hain. Rule F mein jagah 3, 0.04 par paas hoti hai aur jagah 2 ko saath le aati hai.

## Samasya samjho

- Rule H ek bhi jhoothi win se bachata hai; wahi zyada sakht hai.
- Rule F wins mein jhoothon ka hissa kam rakhta hai.
- Fair value kabhi 1 se upar nahi jaati.

> **Note:** 20 metrics kuch na badlen aur independent hon, to lagbhag 64 percent tests mein kam se kam ek 0.05 ke neeche aa jaata hai.

## Hal tak pahuncho

### Example 1: teen p-values

`p` hai 0.02, 0.5, 0.018. Sorted: 0.018, 0.02, 0.5. Rule H 0.054, 0.04, 0.5 maangta hai, isliye fair values 0.054, 0.054, 0.5. Rule F 0.054, 0.03, 0.5 maangta hai, isliye 0.03, 0.03, 0.5. `p` ke kram mein: H 0.054, 0.5, 0.054 aur F 0.03, 0.5, 0.03.

**Kyun ye example?** Yahan dono repairs chahiye, aur dono rules numbers ko ulti dishaon mein le jaate hain.

### Brute force

Har wo level try karo jahan rule ka faisla badal sakta hai aur wahan poora rule chalao. m metrics par lagbhag m squared levels hain, 20,000 ke liye bahut zyada.

### Optimal

Sorted p-values ko H ke liye $m, m-1, \dots, 1$ se aur F ke liye $m/i$ se multiply karo. H ko pehle wale sab paas chahiye: aage se running maximum. F ko baad ka ek paas chahiye: peeche se running minimum. 1 par kaato aur har result `order` par likho.

## Code likho

Input padho, `fair_values` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m log m) hai aur extra space O(m) hai.

Aam galti: Likhne ki jagah `result[order]` padhna. Wo dobara sort karta hai, pehle sort ko ulta nahi karta.

**Poocho ki metric ko kiska intezaar karna hai, aur use kaun bacha sakta hai.**
