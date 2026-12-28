## Samasya

**Adhoori sheet se har reply ka score nikalo, aur har line par batao ki do markers kismat se kitna aage sehmat hain.**

```text
Input     Output
1         0.781250 0.000000 0.625000
3 2 4 2   0.142857 1.000000
3 1
1 0
4 2
1 4
3 -1
3 -1
2 4
3 1
```

Line 0 par teen mein se ek jodi barabar hai, aur kismat se 2/9 milta. Isliye (3/9 - 2/9) / (7/9) = 1/7.

## Samasya samjho

- Blank line sum aur neeche ke weights dono se bahar rehti hai.
- Blank must-pass line reply ko fail karti hai.
- Agreement sirf un replies ko dekhta hai jinke us line par do marks hain.

> **Note:** Kam agreement ka matlab hai ki line theek se nahi likhi gayi, ye nahi ki ek marker bura hai. Teams aisi line ko dobara likhti hain, phir uske score par bharosa karti hain.

## Hal tak pahuncho

### Example 1: do markers jinhe top mark pasand hai

Das replies par har marker nau baar 2 aur ek baar 0 deta hai, alag alag replies par. Isliye p = 0.8. Kismat se 0.9 · 0.9 + 0.1 · 0.1 = 0.82 milta hai. Agreement -0.02 / 0.18 = -0.11 hai.

**Kyun ye example?** 80 percent sunne mein achha hai, phir bhi wo kismat se thoda kharab hai.

### Brute force

Exact fractions ke saath replies aur lines par loop. Is par bharosa karna aasan hai, par Python 100,000 khaanon mein se har ek ko alag se karta hai.

### Optimal

Bhare khaanon ke mask se shuru karo. Markers par uska sum joint marks ka divisor hai; weights ke saath uska product har reply ka apna total. Kismat ke liye marks ko ek naye axis se saare levels se milao aur sirf do marks wale replies rakho. `m * m` se multiply karne par saari gintiyan poore number hain, isliye q = 1 ki jaanch bilkul sahi hai.

## Code likho

Input padho, `mark_sheet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n c top) hai aur extra space O(n c top) hai.

Aam galti: `-1` ko mean mein aane dena, ya uski jagah 0 bhar dena. Khaali khaana bura mark nahi hai.

**Har formula ke liye pehle tay karo ki kaun gina jaayega, phir divide karo.**
