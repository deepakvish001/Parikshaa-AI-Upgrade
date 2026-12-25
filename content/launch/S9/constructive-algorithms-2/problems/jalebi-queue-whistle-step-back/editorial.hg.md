## Samasya

**"Ye log peeche jao" wali sabse kam calls me line sort karo.**

```text
Input         Output
6             2
5 6 3 4 1 2   001100
              000011
```

Blocks hain {1,2}, {3,4} aur {5,6}. Inke numbers 0, 1, 2 ko do binary ank chahiye, to do seetiyan.

## Samasya samjho

- Group peeche jaate waqt apna kram rakhta hai.
- String token number se index hoti hai, line ki jagah se nahi.
- Sorted line ko `0` seeti chahiye.

> **Note:** Output lagbhag `16n` characters ka hai, to chhota rehta hai.

## Hal tak pahuncho

### Example 1: saat logon me chaar blocks

Line `6 3 4 1 7 5 2`. Token 2, 1 ke peeche hai, par 3, 2 ke aage hai, 5, 4 ke aage hai, aur 6, 5 ke aage hai. Blocks: {1,2}, {3,4}, {5}, {6,7}, number 0 se 3. Do seetiyan kaafi hain.

**Kyun ye example?** Isse dikhta hai ki block ke logon ka saath khada hona zaroori nahi; bas kram sahi ho.

### Brute force

Pehli seeti ke liye har group aazmao, phir doosri ke liye, aise hi. Har baar `2^n` group, to 8 logon par hi atak jaata hai.

### Optimal

Har aadmi ka record likho: seeti 1 par nikla, seeti 2 par nikla, ... Baad me nikalne wale peeche rehte hain, aur same record wale purana kram rakhte hain. To aakhri line record se sorted log hain (aakhri seeti sabse bhaari), barabari me purani jagah. Galat kram me khade lagataar tokens ko alag records chahiye. `1..n` ko un jagahon par kaatne se `k` blocks bante hain, aur record har block par badhna chahiye, to `2^t ≥ k`. Block `b` ko `b` ke binary ank dene se ye bound mil jaata hai.

## Code likho

Input padho, `whistlePlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:jalebi-queue-whistle-step-back-run]]

Time complexity O(n log n) hai aur extra space O(n log n) hai.

Aam galti: har seeti me ek block peeche bhejna. Kaam ho jaata hai par `k − 1` seetiyan lagti hain.

**Har seeti aadmi ki jagah ka ek binary ank hai.**
