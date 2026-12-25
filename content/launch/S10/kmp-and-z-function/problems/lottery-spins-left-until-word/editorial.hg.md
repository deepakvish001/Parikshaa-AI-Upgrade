## Samasya

**Board par jo likha hai uske baad, lucky word aane tak aur kitne spins ki expected value hai, batao.**

```text
Input   Output
2       6
aba
ab
```

`aba` ki value 2³ + 2¹ = 10 hai. Board `ab` par khatam hai, jiski value 2² = 4 hai. Jawab 6 hai.

## Samasya samjho

- Board ke ant me `w` ki sabse lambi opening hi maayne rakhti hai.
- Khatam ho chuke game me 0 spins chahiye.
- Value poora number hai, modulo 1000000007 leni hai.

> **Note:** Har matched lambai ki equation likhna sahi hai, par 100000 lambaiyon ke liye solve nahi ho sakti. Fair game wali soch se formula milta hai.

## Hal tak pahuncho

### Example 1: word par daav

`k = 2` aur word `aa` lo. Har spin par ek naya khiladi `a` par 1 rupaya lagata hai, phir dobara `a` par, jeetne par rakam dugni. Jab `aa` pehli baar aata hai, ek spin pehle aaye khiladi ke paas 4 hain aur aakhri wale ke paas 2. Fair game utna hi lautata hai jitna lagaya gaya, to khaali board se 6 spins ki ummeed hai. Board par pehle se `a` ho to 2 wala khiladi pehle se khel me tha, to sirf 6 - 2 = 4 aur.

**Kyun ye example?** Doosra jeetne wala isliye hai kyunki `a`, `aa` ka border hai.

### Brute force

Matched lambaiyon par linear equations solve karo, jiska kharch `O(m³)` hai.

### Optimal

Game khatam hone par paise unke paas hain jinka shuru `w` ka koi border ya khud `w` banata hai. Har ek ke paas `k^L` hai. To shuru se jawab `V(m)` hai, jahan `V(x) = k^x + V(pi[x])`. Board par matched lambai `j` ho to andar baithe khiladiyon ke paas `V(j)` hai, jiske liye naya spin nahi lagta. Jawab `V(m) - V(j)` hai.

## Code likho

Input padho, `spinsLeft` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lottery-spins-left-until-word-run]]

Time complexity O(|w| + |h|) hai aur extra space O(|w|) hai.

Aam galti: sirf sabse lamba border lena, ye bhoolna ki board par `w` pehle se ho sakta hai, ya negative remainder print karna.

**Word ka waiting time uske borders me likha hai.**
