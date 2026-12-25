## Samasya

**Agar speaker har window mein ek hi baar bol sakta hai, to wo asal mein kab aur kisko namaste karta hai?**

```text
Input            Output
10 4             0 asha 1
0 call asha 1    10 meena 3
3 call ravi 2    25 john 4
7 call meena 3
25 call john 4
```

Sample 1 mein `asha` window kholti hai. `ravi` aur phir `meena` uske andar aate hain, to sirf `meena` bachti hai aur 10 par chalti hai. 25 par `john` ko koi window nahi milti aur wo turant chalta hai.

## Samasya samjho

- Window `fn` ke run se shuru hoti hai, call se nahi.
- Wait wali call apna `this` aur arguments saath rakhti hai.

> **Note:** har run ke baad, jaldi ho ya der se, poori window aani chahiye.

## Hal tak pahuncho

### Example 1: bheed wala ek minute

`wait` 5 ke saath calls 0, 1 aur 6 par aati hain. 0 wali chalti hai aur 5 tak window khulti hai. 1 wali wait karke 5 par chalti hai aur 10 tak window kholti hai. 6 wali us window ke andar hai, isliye 6 par nahi, 10 par chalti hai.

**Kyun ye example?** 5 wala run der se hua tha, phir bhi usne gate 5 ms ke liye band kiya.

### Brute force

Pichhle run ka time rakho aur `wait` guzarne par hi call chalne do. Timer nahi chahiye, par jaldi aayi call baad mein chalne ke bajaye hamesha ke liye kho jaati hai.

### Optimal

Khuli window ka timer id aur waiting call ka ek slot rakho. Bina window wali call window kholkar chalti hai; andar wali call slot mein rehti hai. Timer bajne par slot bhara ho to chalao aur agli window kholo. `flush` timer hatakar yahi turant karta hai; `cancel` timer hatakar slot khaali karta hai.

## Code likho

Input padho, `throttle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `flush` mein purana timer zinda chhodna, jo phir nayi window ko chhota kar deta hai.

**Window ke liye ek timer, sabse nayi call ke liye ek slot.**
