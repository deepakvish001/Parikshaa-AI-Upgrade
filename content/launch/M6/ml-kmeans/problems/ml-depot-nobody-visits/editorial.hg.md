## Samasya

**Rounds ko theek karo taaki bina stall wala har depot apne alag door ke stall par jaaye.**

```text
Input     Output
2         3.000000
4 1 2 1   9.000000
0         1
1         1.000000
2         9.000000
9         1
1
50
4 1 2 2
0
1
2
9
1
50
```

Depot 1 khaali hai aur aakhri index bhi hai, isliye diya hua program use dekhta hi nahi aur `nan` print karta hai.

## Samasya samjho

- Do galtiyan hain, aur dono alag alag maps par dikhti hain.
- Sabse door ka stall round ki shuruaat wali distances se chuna jaata hai.
- Ek round mein ek stall par zyada se zyada ek depot aata hai.

> **Note:** Program zyada tar maps par theek lagta hai kyunki jo depot stall par ya uske paas shuru hota hai, wo aksar us stall ko rakhta hai. Aasaan shuruaat wale tests ye galtiyan kabhi nahi dikhate.

## Hal tak pahuncho

### Example 1: do bhatke hue depots

Stalls 0, 4 aur 10, depots 4, 90 aur 95. Saare stalls depot 0 par jaate hain, squared distances 16, 0, 36. Counts 3, 0, 0 hain. Depot 1 stall 10 leta hai, depot 2 stall 0 leta hai, aur depot 0 mean 4.67 par jaata hai.

**Kyun ye example?** Isme list ke ant mein khaali depot hai aur ek saath do khaali depots hain, isliye dono galtiyan dikhti hain.

### Brute force

Plain loops aur lists se rules chalao. Ye sahi hai, par 20,000 stalls guna 40 depots guna 10 rounds 8 million distances hain, plain Python ke liye bahut dheema.

### Optimal

`np.bincount(owner)` sirf sabse bade istemaal hue index tak lamba hota hai, isliye ant ke khaali depots gayab rehte hain; `minlength=k` ise theek karta hai. Khaali depot ek stall le le to us stall ki distance -1 kar do taaki agla kahin aur dekhe. Mean sirf un depots ka lo jinke paas stalls hain.

## Code likho

Input padho, `run_rounds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds n k d) hai aur extra space O(n k) hai.

Aam galti: Khaali depot ko wahin chhod kar `nan` ko chhupana. Program tab chalta hai, par wo depot hamesha ke liye bekaar reh sakta hai.

**Har cluster ko gino, unhe bhi jinhe kisi ne nahi chuna.**
