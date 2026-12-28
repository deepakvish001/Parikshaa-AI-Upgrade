## Samasya

**Pata karo ki seedhi ka sum kyun khisakta hai aur har muqable ko barabar ka len-den banao.**

```text
Input           Output
1               1020.000000 981.150023 998.849977
3 2 1000 40 0
0 1 1
1 2 0
```

Pehla muqabla barabar walon ka hai, isliye 40 · 0.5 = 20 points haath badalte hain. Phir tie 981.15 aur 998.85 ko thoda paas laata hai.

## Samasya samjho

- $E_a$ aur $E_b$ ka sum 1 hai, aur $S_a$ aur $S_b$ ka bhi.
- Isliye har muqable mein dono badlaav ka sum 0 hai.
- `seat` ummeed wale hisse ko hilata hai, rating ko kabhi nahi.

> **Note:** Jo sum badalna nahi chahiye wo aise programs ka sasta test hai. Har muqable ke baad use print karo, jo muqabla use pehli baar tode wahi galti dikhata hai.

## Hal tak pahuncho

### Example 1: barabar walon mein ek jeet

Dono 1000 par, step 100, bonus nahi. Pehla jeet kar 1050 par jaata hai. Toota program ab doosre se 0.5 nahi, 0.429 ki ummeed karta hai aur use 957.1 par le jaata hai. Sum 2007.1 hai. Sahi 950 hai.

**Kyun ye example?** Yahan sirf 7 points ka farq hai, isliye ek muqable mein koi nahi dekhta, par wo har ek mein hota hai.

### Brute force

Har muqable par poori seedhi ki copy banao aur sirf purani copy se padho. Ye sahi hai, par har muqable par `n` steps lagte hain.

### Optimal

Dono purani ratings ko apne alag naam do, ek badlaav nikalo aur use ulte signs ke saath do baar lagao. Tie 0.5 deta hai. Array tricks yahan kaam nahi aati: har muqable ko pichhle ka chhoda hua chahiye, isliye rows par seedha loop hi sahi hai.

## Code likho

Input padho, `ladder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m + n) hai aur extra space O(n) hai.

Aam galti: Sirf ek galti theek karna. Sirf jeet wale data mein tie ka rule sahi lagta hai, aur chhote step par kram ki galti rounding jaisi lagti hai.

**Pehle dono purani values padho, phir dono nayi likho.**
