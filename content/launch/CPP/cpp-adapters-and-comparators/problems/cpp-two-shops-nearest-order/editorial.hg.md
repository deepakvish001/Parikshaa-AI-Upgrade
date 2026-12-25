## Samasya

**Aisa heap kaise banate ho jiska order ek aisi value par depend kare jo program chalte waqt hi pata chalti hai?**

```text
Input     Output
10 50 7   7
1 1 13    45
1 1 7     13
1 2 45    -1000000
2 1
2 2
2 1
2 2
```

Position 10 wali dukaan 1 ke orders 13 aur 7 dono 3 door hain, to pehle 7 aur baad mein 13 deliver hota hai. Dukaan 2, 45 deliver karti hai aur phir uske paas kuch nahi, to `-1000000` print hota.

## Samasya samjho

- Har dukaan apni position se doori naapti hai.
- Dono queues ek saath zinda hain, isliye ek global position kaafi nahi.
- Barabar doori ka faisla chhoti position karti hai.

> **Note:** doori zyada se zyada 200000 hai, to `int` kaafi hai.

## Hal tak pahuncho

### Example 1: dono taraf tie

Dukaan 4 par hai aur orders 9, 1 aur 7 aate hain. Dooriyan 5, 3 aur 3 hain. Order 1 aur 7 barabar hain aur 1 chhota hai, to delivery 1, phir 7, phir 9 hoti hai.

**Kyun ye example?** sirf chhoti position kaafi nahi: 7, 9 se pehle jaata hai kyunki wo paas hai.

### Brute force

Har dukaan ke orders `vector` mein rakho aur har delivery par sabse paas wala dhoondo, jisme har baar poori list chalti hai.

### Optimal

Lambda `home` ko value se capture kar sakta hai, to har queue apni position saath rakhti hai. Lambda ke type ka koi naam nahi hota, isliye teesre template argument mein `decltype(later)` likho. C++17 mein lambda type khud se nahi ban sakta, isliye object ko constructor mein bhi do: `(later)`. Function queue ko `auto` se return karta hai. Lambda ke andar `true` tab do jab `a`, `b` se door ho, ya barabar door par badi position wala ho.

## Code likho

Input padho, `nearestFirst` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: `home` ko ek shared variable mein rakhna; phir dusri dukaan pehli ka order badal deti hai ya pehli ki position use karti hai.

**Order ko jo chahiye wo capture karo, type `decltype` se likho, aur lambda pass karo.**
