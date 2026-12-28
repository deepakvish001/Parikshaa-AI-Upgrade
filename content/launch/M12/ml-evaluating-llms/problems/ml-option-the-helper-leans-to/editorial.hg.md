## Samasya

**Har sawaal mein wo option dhoondho jise helper sabse zyada log-probability deta hai, ek baar total se aur ek baar har token ke average se.**

```text
Input          Output
1              0 0
2 2 3          1 0
1 0            0.500000 1.000000
1 -2 9 9
3 -1 -1 -0.5
2 -0.5 -1 5
1 -3 -7 0
```

Pehle sawaal ke option 0 mein ek token hai, -2 par. Option 1 mein teen tokens hain jinka sum -2.5 hai. Total chhote wale ko pasand karta hai, average -0.833 ko -2 se behtar maanta hai.

## Samasya samjho

- Row ki sirf pehli `lengths[i, o]` values asli hain.
- Length 0 ka matlab hai ki aisa option hai hi nahi.
- Barabar scores mein sabse chhota option number jeetta hai.

> **Note:** Probabilities ko multiply karna aur unke logs ko jodna ek hi baat hai, par bahut saare chhote numbers ka product computer mein 0 ho jaata hai. Isiliye models logs dete hain.

## Hal tak pahuncho

### Example 1: payment ke do jawab

Option "Cash" mein ek token hai, -2.25 par. Option "UPI after the ride" mein -1.5, -0.25, -0.5, -0.75, -0.25 hain, kul -3.25. Total se Cash jeetta hai. Average mein -2.25 ke saamne -0.65 hai, isliye UPI jeetta hai.

**Kyun ye example?** Pehle token ke baad lamba option har step par bahut sambhav hai, phir bhi uska total haar jaata hai.

### Brute force

Sawaal, option aur token par teen loops. Ye sahi hai, par Python mein 100,000 alag alag jod ek array sum ke saamne dheeme hain.

### Optimal

Jagah 0 se m - 1 ko lengths se milao, asli tokens ka mask mil jaayega; kachre ki jagah 0 rakho aur aakhri axis par sum karo. Length se divide karo, jo 1 se kam na ho. Gayab options ko minus infinity do aur `argmax` lo, jo barabar values mein pehla hi deta hai.

## Code likho

Input padho, `pick_options` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q k m) hai aur extra space O(q k m) hai.

Aam galti: Gayab option ka score 0 chhod dena. Saare asli scores zyada se zyada 0 hain, isliye jo option hai hi nahi wahi jeet jaata hai.

**Pehle mask, phir sum, aur soch samajh kar tay karo ki lambai ka asar hona chahiye ya nahi.**
