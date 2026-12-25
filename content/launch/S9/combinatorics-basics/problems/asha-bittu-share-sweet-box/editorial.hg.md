## Samasya

**Pieces baantne ke wo tareeke gino jinme Asha aur Bittu dono ko kuch mile.**

```text
Input     Output
4         50
1 1 1 1
```

4 pieces me se har ek 3 jagah ja sakta hai, to 81 bantware hain. Asha 16 me khaali hai aur Bittu 16 me. Jisme saare pieces dabbe me reh gaye wo dono me hai, isliye jawab 81 - 32 + 1 = 50.

## Samasya samjho

- Ek bantwara har kind ki do ginti se tay hota hai: Asha kitne leti hai aur Bittu kitne leta hai.
- Kind `i` me unka jod `c[i]` se zyada nahi; baaki dabbe me rehta hai.
- "Kam se kam ek piece" saare kinds ke total ki baat hai.

> **Note:** Ginti bahut badi hoti hai, isliye sirf remainder print hota hai.

## Hal tak pahuncho

### Example 1: 2 aur 1 pieces wale do kinds

2 pieces wale kind me 6 jode hain: (0,0), (1,0), (0,1), (2,0), (1,1), (0,2). 1 piece wale kind me 3 jode hain. Saare bantware: 18. Asha khaali: 3·2 = 6. Bittu khaali: 6. Dono khaali: 1. Jawab: 18 - 12 + 1 = 7.

**Kyun ye example?** Isme ek se zyada piece wala kind hai, jahan jodon ki ginti koi power nahi hoti.

### Brute force

Har kind ke liye har jodi aazmao aur aakhir me dono bachchon ko check karo. `c[i]` `10^9` tak ho to ek kind me bhi bahut zyada jode hain.

### Optimal

Kinds ek doosre par asar nahi karte, isliye guna karo. `c` pieces wale kind me `(c+1)(c+2)/2` jode hain. Acche bantwaron se aasaan kharab bantware ginna hai. Agar Asha ko kuch nahi mila, to Bittu 0 se `c` pieces leta hai, yaani har kind me `c+1` raaste. Bittu ke liye bhi yahi. Dono ko kuch nahi, ye sirf 1 tareeka hai. To jawab: saare - 2·(`c+1` ka product) + 1. 2 se divide remainder lene se pehle karo.

## Code likho

Input padho, `shareWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:asha-bittu-share-sweet-box-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: har bachche ko har kind se kuch dene ki shart lagana, ya `+1` bhool jaana.

**Independent faislon ko guna karo, phir kharab cases ghatao aur double ginti sudhaaro.**
