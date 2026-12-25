## Samasya

**Saare crates do bhaiyon me aise baanto ki dono totals ka antar sabse kam ho.**

```text
Input     Output
4         1
7 5 4 3
```

Crates 7, 5, 4 aur 3 kg ke hain, kul 19 kg. Odd total barabar nahi bat sakta. 9 aur 10 ke hisse ban sakte hain, to jawab 1 hai.

## Samasya samjho

- Saare crates baantne zaroori hain.
- Kis bhai ko kitne crates mile, isse farak nahi padta.
- Sirf antar print karna hai, ye nahi ki kisko kaun sa crate mila.

> **Note:** Sirf ye tay karo ki Raju ko kya milega; baaki sab Sonu ka hai.

## Hal tak pahuncho

### Example 1: aisa case jahan sabse bhaari crate halke side ko dena fail hota hai

Crates 5, 5, 4, 3 aur 3 lo, total 20. Aadha 10 hai. Table 10 ko 4 + 3 + 3 se banati hai, aur baaki do crates 5 + 5 dete hain. Antar 0 hai. Bhaari se shuru karke halke side ko dene par 5 aur 5, phir 4 ek ko, 3 doosre ko, aur aakhri 3 se 11 aur 9 bante hain, antar 2.

**Kyun ye example?** Isse dikhta hai ki ek tez greedy rule best split chhod sakta hai.

### Brute force

Raju ke liye crates ka har set try karo. 100 crates par 2^100 sets hote hain.

### Optimal

Agar halka hissa `s` aur total `S` ho, to antar `S - 2s` hai. To aisa sabse bada `s` chahiye jo `S / 2` se bada na ho aur kuch crates se banta ho. 0 se `S / 2` tak ke totals ki true/false table rakho. Har crate ke liye use bade total se chhote ki taraf update karo. Phir sabse bada true total lo.

## Code likho

Input padho, `smallestGap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:brothers-split-harvest-crates-run]]

Time complexity O(n · S), S is the total weight hai aur extra space O(S) hai.

Aam galti: is greedy rule par bharosa karna ki agla crate hamesha halke bhai ko do.

**Sabse kareeb split ka matlab hai aadhe ke sabse paas wala subset sum.**
