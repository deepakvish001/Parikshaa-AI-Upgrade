## Samasya

**Diye gaye rules se tree banao, usse har phone ke `k` sabse paas ke stations dhoondho, aur visit hue nodes gino.**

```text
Input     Output
1         1 3
7 2 2 1   2 5
1 5
3 2
4 8
6 6
8 3
9 9
7 1
4 3
5 7
```

Pehle phone ko 7 mein se 3 nodes chahiye, doosre ko 5, kyunki root ki fence uske best station se paas se guzarti hai.

## Samasya samjho

- Har node mein ek station hai, andar wale nodes mein bhi.
- Ginti steps ke kram par tiki hai, isliye rules bilkul waise hi chalne chahiye.
- Jo child nahi hai uska koi kharch nahi.

> **Note:** Tree tab kaam aata hai jab axes kam hon. 20 axes par lagbhag har fence sabse kharab rakhe station se paas hoti hai, aur lagbhag saare nodes visit hote hain.

## Hal tak pahuncho

### Example 1: ek line par paanch stations

Stations 1, 4, 6, 9, 15 par hain aur `k = 1`. Root 6 hai, uske children 4 aur 15. 10 wala phone 6 (distance 4), phir 15 (5), phir 9 (1) visit karta hai. Root par lautkar fence 4 door hai, 1 se zyada, isliye 1 aur 4 chhoot jaate hain: 3 visits.

**Kyun ye example?** Shuru mein fence best se zyada door nahi thi; paas wali taraf dhoondhne ke baad hi hui.

### Brute force

Har phone ko har station se milana 20 million distances hai, aur usse ye pata bhi nahi chalta ki tree kitne nodes visit karta hai.

### Optimal

Left, right aur axis ko station index se rakho. Walk station ko saamne rakhta hai, paas wali taraf jaata hai, phir squared gap ko sabse kharab rakhe pair se compare karta hai. Fence ke peeche ka har station us ek axis par phone se kam se kam gap jitna alag hai, isliye uski distance bhi kam se kam gap hai. Barabar ho to bhi andar jaana hai, kyunki wahan chhote index wala station ho sakta hai.

## Code likho

Input padho, `stations_by_tree` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log^2 n) to build, about O(k + log n) nodes a phone when d is small hai aur extra space O(n) hai.

Aam galti: Pehle child mein jaane se pehle hi dono ki jaanch kar lena. Tab rakhi list abhi kamzor hoti hai, aur bahut zyada visit hota hai.

**Ek axis akeli hi lower bound de deti hai, aur na kehne ke liye lower bound kaafi hai.**
