## Samasya

**Wo hisse gino jinhe alag colour ki padosi cycles hata hata kar khaali kiya ja sake.**

```text
Input         Output
6             7
1 1 2 1 3 2
```

9 even hisson me se sirf do me ek colour aadhe se zyada hai, dono me colour 1, to 7 bachte hain.

## Samasya samjho

- Odd hisse kabhi poore nahi bik sakte.
- Jo colour aadhe se zyada cycles par ho, wo poora pair nahi ho sakta.
- Aisa colour na ho aur length even ho, to hamesha koi jodi nikal sakte hain jo naya majority na banaye.

> **Note:** Bina majority wale even hisse me agar koi colour theek aadha hai, to use padosi ke saath hatao; warna koi bhi alag jodi hatao.

## Hal tak pahuncho

### Example 1: beech me ek bhaari colour

Colours 2 1 1 3 lo. Even hisse: length 2 ke teen aur length 4 ka ek. Sirf jodi 1 1 kharab hai, kyunki chaaron cycles me colour 1 theek aadha hai. To 3 sellable hain.

**Kyun ye example?** Isse theek aadha (chalta hai) aur aadhe se zyada ka farak dikhta hai.

### Brute force

Har start se hissa badhao aur colour counts rakho. `n = 10^5` par ye lagbhag 5 * 10^9 steps hain.

### Optimal

`(n/2) * ((n+1)/2)` me se even majority hisse ghatao. Colour fix karo: use +1 aur baaki ko -1 do, to hissa kharab hai jab balance badhe, aur length even hai jab dono balance ki parity same ho. Paas paas ki `w` copies sirf apne `w` jagah ke andar majority ban sakti hain, to copies ko blocks me jodo jinki kul length `w` ka kuch guna hai. Block me balance ek se hilta hai, to pehle aaye same parity ke chhote balances ki ginti ek step me update hoti hai.

## Code likho

Input padho, `countSellable` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stretches-sold-as-mixed-pairs-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har colour ke liye poori line scan karna, jo zyada colours par quadratic hai.

**Majority sirf apni copies ke paas hi ho sakti hai, isliye saare colours milakar O(n) lagta hai.**
