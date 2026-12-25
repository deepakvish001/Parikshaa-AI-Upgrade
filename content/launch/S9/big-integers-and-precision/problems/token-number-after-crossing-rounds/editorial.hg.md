## Samasya

**Saare rounds ke baad bache n-ve token ka asli number batao.**

```text
Input     Output
4 4       13
2 3 4 5
```

Rounds 2, 3, 4, 5 me chauthe bache token ki jagah aakhri round se pehle 4 thi, phir 5, phir 7, phir 13.

## Samasya samjho

- Har round sirf un tokens ko ginta hai jo abhi bache hain.
- Jawab C, C++ ya Java ke kisi bhi built-in integer se bahut bada ho sakta hai.
- Token 1 kabhi nahi kat-ta, kyunki har step kam se kam 2 hai.

> **Note:** Line kabhi khatam nahi hoti, to kuch banane ko hai hi nahi. Sirf ek token maayne rakhta hai.

## Hal tak pahuncho

### Example 1: step 4 wala ek round

k = 4 par bache tokens 1, 2, 3, 5, 6, 7, 9 hain. 7-va 9 hai. Formula 7 + (7-1)//3 = 9 deta hai.

**Kyun ye example?** 6, 3 ka multiple hai, aur off-by-one yahin dikhta hai.

### Brute force

Tokens ko ek ek karke kaato. Step 2 ke 10000 rounds me jawab me lagbhag 3000 digits hote hain, to ye kabhi poora nahi hota.

### Optimal

Step k wale round me har poore group me k-1 bache token aur phir 1 kata token hota hai. Nayi jagah x wale bache token se pehle (x-1)//(k-1) poore group hain, to purani jagah x + (x-1)//(k-1) thi. Aakhri round pehle ulta karo. x ko nau digits wale limbs me rakho: copy karo, 1 ghatao, chhote number k-1 se divide karo aur jodo.

## Code likho

Input padho, `originalToken` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:token-number-after-crossing-ro-run]]

Time complexity O(r · d), d is the number of limbs of the answer hai aur extra space O(d) hai.

Aam galti: x - 1 ki jagah x lena. Jo token apne group ka aakhri bacha token hai, wo us group ke kate token ko paar nahi karta.

**Jab process sirf cheezein hataata ho, to ek bachi cheez ko ulta follow karo.**
