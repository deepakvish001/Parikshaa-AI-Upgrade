## Samasya

**Har bimaari ko F1 se score do aur scores ko teen tareeke se jodo.**

```text
Input         Output
1             0.655556 0.666667 0.677778
6 4
0 0 0 1 1 2
0 0 1 1 2 2
```

Chhe mein se chaar patte sahi hain, isliye micro 0.666667 hai. Sabse aam bimaari ka F1 sabse achha hai, 0.8, isliye weighted macro se upar rehta hai.

## Samasya samjho

- Jo bimaari dono arrays mein nahi hai wo macro mean se bahar rehti hai.
- Jo sirf ek array mein hai wo andar rehti hai, 0 ke saath.
- Weights true counts hain, guessed counts nahi.

> **Note:** Har patte ka ek true aur ek guessed label hai, isliye micro ke dono sums $n$ hain. Tab micro F1 bas sahi guesses ka hissa hai.

## Hal tak pahuncho

### Example 1: ek rare bimaari wala khet

Truth mein bimaari 0 ke 9 patte aur bimaari 1 ka 1 patta hai; app hamesha 0 kehta hai. Bimaari 0: 18 / 19 = 0.947368. Bimaari 1: 0. Macro 0.473684, micro 0.9, weighted 0.852632.

**Kyun ye example?** Teen mein se do numbers theek dikhte hain jabki ek bimaari kabhi mili hi nahi. Sirf macro haath uthata hai.

### Brute force

Har bimaari ke liye saare patton par dobara jao. 1,000 bimaariyan aur 100,000 patte hon to 100 million steps hain, Python mein bahut dheema.

### Optimal

Ek hi pass saari bimaariyon ke kaam aata hai. `truth` ke labels gino, `guess` ke labels gino, aur un patton ke labels gino jahan dono ek hain. Length `k` ke ye teen arrays kaafi hain. Safe denominator se divide karo, taaki absent bimaari 0 / 0 na de, aur mask se use macro mean ke bahar rakho. Weighted mein uska true count 0 hai, isliye wo apne aap hat jaati hai.

## Code likho

Input padho, `three_f1_averages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + k) hai aur extra space O(n + k) hai.

Aam galti: Macro mean sirf truth mein mili bimaariyon par lena. Tab app ka banaya hua galat naam wahan kuch nuksaan nahi karta.

**Average par bharosa karne se pehle poochho ki vote kisko mila.**
