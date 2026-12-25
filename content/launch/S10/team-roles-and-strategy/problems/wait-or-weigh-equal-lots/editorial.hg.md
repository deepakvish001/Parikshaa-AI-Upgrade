## Samasya

**Ek tarazu par barabar tulaiyan karke har truck time poora karo aur jitna jaldi ho khatam karo.**

```text
Input   Output
3 3     10
0 10
1 4
7 11
```

Minute 0 par tarazu khaali hai, par tab shuru karne se doosra lot bigadta hai. Ek minute rukne se teeno minute 10 tak nikal jaate hain.

## Samasya samjho

- Saare lots ka `p` barabar hai, isi se tez tareeka mumkin hai.
- Jaan boojhkar khaali baithna allowed hai aur kabhi zaroori.
- `-1` ka matlab koi bhi timing kaam nahi karti.

> **Note:** Wo minute khatarnak hai jahan se shuru karne par baad me aane wale urgent lots ka koi group apne truck se chook jaye.

## Hal tak pahuncho

### Example 1: ek sabr wala lot aur ek urgent

`p = 10`, lots (0, 100) aur (1, 11) lo. Urgent lot akela 11 se pehle bhara jaye to 1 par shuru hota hai. 1, 1 + 10 se kam hai, to -9 aur 1 ke beech koi tulai shuru nahi ho sakti. Minute 0 band hai, aur jawab 21 hai.

**Kyun ye example?** Sirf urgent wala niyam sabr wale lot ko 0 par shuru karke fail hota hai.

### Brute force

Lots ka har kram try karo. Baarah lots par hi karodon kram ho jaate hain.

### Optimal

Arrival times ko sabse bade se lo. Har truck time `D` ke liye wo sabse late minute rakho jahan `r` ya baad me aane wale aur `D` tak due lots shuru ho sakte hain, peeche se bhare hue aur pata gaps ko chhodte hue. Sabse chhota aisa minute `c` agar `r` se kam ho to `-1`. Agar `r + p` se kam ho, to `c - p` aur `r` ke beech shuru hui tulai `c` par bhi chal rahi hogi, isliye wo starts band karo. Aakhir me aaye hue sabse urgent lot ko tolo, band gap me kabhi shuru mat karo. Isse kaam sabse jaldi khatam hota hai.

## Code likho

Input padho, `closingMinute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wait-or-weigh-equal-lots-run]]

Time complexity O(n^2 log n) hai aur extra space O(n) hai.

Aam galti: sirf agle urgent arrival ko dekhkar rukne ka faisla karna. Kai lots ka group milkar rukne par majboor kar sakta hai.

**Pehle wo minute dhoondho jahan kuch shuru nahi karna, phir greedy chalo.**
