## Samasya

**Requests ko kram se padho aur har wo request manzoor karo jo rules aur pehle ki manzooriyon ke saath ab bhi poori ho sake.**

```text
Input      Output
4 2 4      1001
-1 2
-2 -3
1 -2 3 4
```

`1` manzoor karne se actor 2 laal aur actor 3 neela ho jaata hai. Requests `-2` aur `3` isse takraati hain. Actor 4 kisi rule me nahi hai.

## Samasya samjho

- Rule `u v` ka matlab: agar `u` jhootha hai to `v` sach hona chahiye, aur ulta bhi.
- Mana hui request koi vaada nahi chhodti; sirf manzoor wali baad ki requests ko rokti hain.
- `NO` sirf rules ki baat hai, chahe koi request un actors ka naam na le.

> **Note:** Rules na hon to sirf ek actor ki do ulti requests takraa sakti hain.

## Hal tak pahuncho

### Example 1: do kadam door ka takraav

Rules: `-1 2`, `-1 -2`. Request `1` pehle rule se actor 2 ko laal aur doosre se neela karti hai. Ye takraav hai, to mana, aur actor 1 neela fix. Phir request `2` kuch force nahi karti aur manzoor hoti hai.

**Kyun ye example?** Isse dikhta hai ki wish namumkin ho sakti hai chahe koi ek rule use seedha na roke.

### Brute force

Rules maanne wale saare coat chunav rakho aur har request par chhaanto. 3000 actors ke saath chunav bahut zyada hain. Har request par poora system dobara solve karna bhi karib 6000 guna 18000 steps hai.

### Optimal

Ek ek wish se rang fix karo aur forced rang follow karo. Takraav na aaye to jis rule ka ek taraf gaya, uska doosra taraf sach hai. Jo rules khule hain unme sirf free actors hain, yaani wo original rules ka hissa hain, isliye ye rang rakhna kabhi nuksaan nahi karta. Takraav aaye to sirf isi failav ko wapas lo aur ulti wish fix karo, jo tab mumkin honi hi chahiye, jab tak rules hi namumkin na hon. Isliye ek actor zyada se zyada ek baar failed failav karata hai. Aakhir me har free actor ko rang do; dono fail hon to `NO`.

## Code likho

Input padho, `grantRequests` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coat-requests-in-order-of-seni-run]]

Time complexity O(n · (n + m) + q) hai aur extra space O(n + m) hai.

Aam galti: failed failav ke rang wapas lena bhool jaana, ya un actors ko check na karna jinka naam kisi request me nahi tha.

**2-SAT me bina takraav wala failav hamesha ke liye rakhna safe hai.**
