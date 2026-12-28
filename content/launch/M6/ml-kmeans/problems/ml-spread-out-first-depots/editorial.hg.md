## Samasya

**Ek ke baad ek `k` stalls chuno, jahan stall ka chance sabse paas wale depot se uski squared distance ke saath badhta hai.**

```text
Input       Output
2           0 3
4 2 2       26
0 0         2 0
3 4         0
0 1
6 8
0 5000
3 1 2
7
7
7
9999 2000
```

Stall 0 se door wala stall 3 kul 126 weight mein se 100 rakhta hai, isliye patti ka beech usi par girta hai.

## Samasya samjho

- Chune hue stall ka weight 0 hota hai, isliye jab tak kuch weight bacha hai wo dobara nahi nikal sakta.
- `u` das-hazaarven hisson mein hai, isse har comparison whole numbers mein rehta hai.
- Running sum target se strictly zyada hona chahiye.

> **Note:** Hamesha sabse door wala stall lena milta julta lagta hai, par tab sheher se bahut bahar ka akela stall pakka depot ban jaata. Weight se nikaalne par wo sirf zyada sambhav hota hai.

## Hal tak pahuncho

### Example 1: sadak par teen stalls

Stalls 0, 1 aur 4 par, pehla depot 0 par, `u` = 500. Weights 0, 1, 16 hain aur total 17. Target 0.05 guna 17 = 0.85 hai. Running sum 0 hai, phir 1, jo usse zyada hai: agla stall 1 hai, jabki stall 2 kahin zyada sambhav tha.

**Kyun ye example?** Isse dikhta hai ki sabse door wala stall sirf sambhav choice hai, pakki nahi.

### Brute force

Har naye depot ke liye har stall ko ab tak ke saare depots se naapo. 20,000 stalls aur 60 depots par ye kareeb 35 million distances hain, plain Python ke liye bahut dheema.

### Optimal

Sabse paas wala depot tabhi badalta hai jab naya depot aur paas ho. Isliye weights rakho aur naye depot ki distance ke saath minimum lo. Cumulative sum aur right side se search agla index de dete hain.

## Code likho

Input padho, `first_depots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n k d) hai aur extra space O(n) hai.

Aam galti: "Strictly zyada" ki jagah "barabar ya zyada" se search karna. `u` = 0 par ye weight 0 wale stall par girta hai.

**Sabse chhoti distance rakho, use naye centre se update karo, aur running sum par draw karo.**
