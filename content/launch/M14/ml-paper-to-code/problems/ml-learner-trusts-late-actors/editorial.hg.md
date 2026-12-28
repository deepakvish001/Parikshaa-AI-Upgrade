## Samasya

**Purani policy se khele gaye steps se theek kiye hue value targets, advantages aur logits ka gradient nikalo.**

```text
Input           Output
1               3.00000000
3 1 2 0.5 1 1   4.00000000
0 0             4.00000000
1.0986 0        1.00000000
0 0             0.00000000
0 0             3.00000000
0 0             -0.50000000 0.50000000
0 0             0.00000000 -0.00000000
0               -1.50000000 1.50000000
1
0
1
2
0
0
0
0
2
4
1
8
```

Beech ka ratio 0.5 hai, isliye wo step apna error aadha karta hai aur baad ke sudhaar ka bhi aadha hi aage jaane deta hai. Targets 3, 4 aur 4 aate hain.

## Samasya samjho

- Kisi step par `done` ka matlab hai ki uske baad wali state doosre episode ki hai.
- Dono caps ka kaam alag hai: pehla tay karta hai ki targets kis taraf jaate hain, doosra ki sudhaar kitni door jaata hai.
- Loss mein advantage ek fixed number hai, isliye targets se koi gradient nahi behta.

> **Note:** Policies barabar hon aur caps 1 hon to saare weights 1 hain, andar ki values jodon mein kat jaati hain, aur target steps ka seedha return plus aakhri value hai.

## Hal tak pahuncho

### Example 1: do steps, gamma 0.5, saare ratios 1

Values 2 aur 4 hain, boot value 6, rewards 1 aur 1. Aakhri delta 1 + 3 - 4 = 0 hai aur uska target 4. Pehla delta 1 + 2 - 2 = 1, saath laaya hissa 0.5 · 0 = 0, target 3. Seedha return bhi 1 + 0.5 · 1 + 0.25 · 6 = 3 deta hai.

**Kyun ye example?** Ye recursion ko aise sum se jaanchta hai jo har koi haath se kar sakta hai.

### Brute force

Har shuruaati step ke liye baad ke saare deltas unke products ke saath jodo. 1500 steps par ye har actor ke liye das lakh se zyada terms hain.

### Optimal

Step s ka sum uska apna delta plus discount guna c guna step s + 1 ka sum hai. Peeche se ek pass mein sab mil jaate hain, sab actors ke liye ek saath. `done` ko sabse pehle discount mein daal do, tab agli value, saath laaya hissa aur advantage sab sahi jagah katte hain. Gradient ke liye log-probability ka derivative one-hot action minus probabilities hai; loss sign palat deta hai.

## Code likho

Input padho, `vtrace` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T · B · K) hai aur extra space O(T · B · K) hai.

Aam galti: Episode ke ant par sirf agli value kaatna. Tab naye episode ke sudhaar purane mein leak hote rehte hain.

**Episode ka ant discount mein daalo, phir ek baar peeche se chalo.**
