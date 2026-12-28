## Samasya

**Kai heads wale attention ko theek karo taaki har head sirf apne columns padhe aur likhe.**

```text
Input   Output
1       1.000000 2.761594
2 2 2   1.964028 2.995055
0 1
2 3
1 0
0 1
1 0
0 1
1 0
0 1
1 0
0 1
```

Head 0 ko 0 aur 2 dikhna chahiye, yaani pehla column. Toota program use 0 aur 1 deta hai, yaani pehli row.

## Samasya samjho

- Head ke paas columns hote hain; words wo hamesha saare padhta hai.
- Scores head ke apne columns ki ginti ke root se divide hote hain.
- Heads 0, 1, 2, ... ke kram mein saath saath rehte hain.

> **Note:** Dono versions mein shapes sahi hain, isliye koi error nahi aata. Sirf axes ka matlab galat hai.

## Hal tak pahuncho

### Example 1: 0 se 11 tak ke numbers

0 se 11 ko 4 columns ki 3 rows mein rakho aur 2 heads lo. Head 0 ke paas 0 1, 4 5, 8 9 hona chahiye. Seedha (2, 3, 2) mein kaatne par use 0 1, 2 3, 4 5 milta hai: word 0 poora aur word 1 ka aadha.

**Kyun ye example?** Ginti wale numbers apni purani jagah khud batate hain, isliye kya kahan gaya ye padha ja sakta hai.

### Brute force

Heads aur words ke jodon par loops mein har head ke columns haath se chuno. Sahi hai, par 32 columns wale 1000 words ko lagbhag 64 million multiplications lagti hain.

### Optimal

Reshape sirf padhne ke kram ko tukdon mein kaatta hai. Ek row ke tukde uske heads hain, isliye (n, heads, size) mein kaato, phir pehle do axes badlo; ab har head ke paas words aur columns ki table hai. Jodna wahi raasta wapas hai: pehle axes badlo, phir (n, d) banao. Ek head ya ek word par badalne se kuch nahi hota, isliye wo tests pass hote the.

## Code likho

Input padho, `many_readers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 * d + n * d^2) hai aur extra space O(n^2 * heads) hai.

Aam galti: Kaatna theek karna aur jodna bhool jaana, jisme wahi galti hai.

**Reshape kaatta hai, transpose hilata hai: axes ki jagah badle to dono chahiye.**
