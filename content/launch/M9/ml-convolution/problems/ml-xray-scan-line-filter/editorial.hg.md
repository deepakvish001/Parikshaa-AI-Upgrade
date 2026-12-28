## Samasya

**Har pal un readings ka weighted sum nikaalo jo tay kadam ki doori par hain aur abhi ki reading par khatam hoti hain.**

```text
Input       Output
2           2.000000 4.000000 5.000000 6.000000 8.000000
5 3 2       2.000000 -0.500000 1.000000
1 2 3 4 5
1 -1 2
3 2 5
4 -1 2
3 0.5
```

Dilation 2 ke saath time 4 ki value time 0, 2 aur 4 ki readings leti hai: 1 · 1 - 1 · 3 + 2 · 5 = 8.

## Samasya samjho

- Aakhri weight abhi ki reading ka hai.
- Shuruaat se pehle ki readings 0 hain, isliye shuru ki values kam weights leti hain.
- Har reading ke liye ek value hai, na kam na zyada.

> **Note:** Awaaz aur text ke models yahi shape lete hain. Dilation 1, 2, 4, 8 ek ke baad ek lagao, to kuch chhote filters bahut peeche tak dekh lete hain.

## Hal tak pahuncho

### Example 1: ek goonj

Readings 6 1 0 2, weights 0.5 aur 1, dilation 3. Time 0, 1 aur 2 par teen kadam pehle kuch nahi hai: 6, 1, 0. Time 3 par time 0 ki reading andar aati hai: 2 + 0.5 · 6 = 5.

**Kyun ye example?** Isse dikhta hai ki shuruaat shaant hoti hai aur door ki reading achanak andar aati hai.

### Brute force

Do loops, times par aur weights par. 40,000 readings aur 200 weights par ye plain Python mein 8 million steps hain; yahan ye chal jaata hai, par scan ya filter jitna lamba ho utna dheema hota hai.

### Optimal

Loops ko palat do. Weight `j` hamesha `d * (K - 1 - j)` kadam peeche dekhta hai, isliye output mein uska hissa poora scan hai, utna daayein khiska hua aur multiply kiya hua. Har weight ke liye aisi ek copy jodo. Khiskaav scan jitna lamba ho to copy bahar nikal chuki hai aur chhod di jaati hai.

## Code likho

Input padho, `line_filter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n K) hai aur extra space O(n) hai.

Aam galti: Dono taraf barabar padding karna, jaise images mein karte hain. Output ki lambai sahi hoti hai aur wo smooth dikhta hai, par wo aisi readings leta hai jo abhi aayi hi nahi.

**Saari padding baayein rakho, phir filter cheating nahi kar sakta.**
