## Samasya

**Station `x` ki jagah un lists me nikaalo jo dono sides se pehle, beech me aur baad me likhi jaati hain.**

```text
Input            Output
5                2 2 3
10 20 30 40 50
20
```

Anil 20 ko doosre number par, Bina bhi doosre par, aur Charu teesre par likhti hai, to jawab 2 2 3.

## Samasya samjho

- Har number ek station hai, aur `-1` yaani wahan line nahi.
- Saare numbers alag hain, to `x` har list me ek hi baar aata hai.
- Input ki aakhri line `x` hai.

> **Note:** Teeno lists me wahi stations hain, bas kram alag hai.

## Hal tak pahuncho

### Example 1: ek junction jiski ek side lambi hai

`3 7 -1 5` aur `x = 7` lo. Anil 3 7 5 likhta hai, Bina 5 7 3, aur Charu 5 7 3. To station 7 teeno me doosre number par hai.

**Kyun ye example?** Isse dikhta hai ki side na hone par do inspector ek jaisa likh sakte hain.

### Brute force

Har inspector ke liye alag walk karo aur har list me dhoondho. O(n) hai, par wahi code teen baar likhna padta hai.

### Optimal

Walk teeno ke liye same hai: left side right se pehle. Sirf likhne ka waqt alag hai. To ek recursive function teeno lists bharta hai: calls se pehle Anil ki, beech me Bina ki, aur baad me Charu ki. Phir har list me `x` dhoondho aur jagah ke liye 1 jodo.

## Code likho

Input padho, `placeInRounds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:three-inspectors-one-station-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: jagah 0 se ginna, ya ye gadbad karna ki kaunsi list beech me aur kaunsi baad me likhi jaati hai.

**Ek walk, teen mauke, teen orders.**
