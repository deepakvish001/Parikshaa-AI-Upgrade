## Samasya

**Wo text dhoondho jiske zinda paths milkar sabse bhaari hain, har frame ke baad sirf kuch texts rakhte hue.**

```text
Input                     Output
1                         -0.579797 1 1
2 3 4 0
0.00 0.00 0.00
0.00 0.00 0.00
0.00 0.00 0.00
-0.6931 -0.9163 -2.3026
-0.6931 -0.9163 -2.3026
```

Text 1 ka koi akela path "0 0" se bada nahi, par uske teen paths milkar 0.56 hain, 0.25 ke saamne.

## Samasya samjho

- Pehle jhund ek hote hain, phir silence hatte hain.
- Bonus sirf text par depend karta hai, isliye ek text ke saare paths ka bonus ek hai.
- Chhoda hua text apne paths saath le jaata hai. Wahi text kisi rakhe hue text se dobara ban sakta hai, par sirf naye paths ke saath.

> **Note:** Har frame ka sabse achha symbol lene se sabse achha path milta hai. Ye tez hai, par ye doosre sawaal ka jawab hai.

## Hal tak pahuncho

### Example 1: ek judwa

Text 1 ke paas silence par khatam paths mein 0.3 hai aur 1 par khatam paths mein 0.2. Agla frame awaaz 1 ko chance 0.5 deta hai. 0.2 text 1 mein hi 0.1 bankar rehta hai. 0.3 se text 1 1 banta hai, 0.15 ke saath. Sirf ek jod 0.5 hota to hum inhe alag nahi kar paate.

**Kyun ye example?** Ek hi awaaz ke do matlab hain, aur sirf uske pehle ka silence batata hai ki kaunsa.

### Brute force

Saare paths rakhna har frame par K guna badhta hai. 30 symbols par ye paanch ya chhe frames mein hi ruk jaata hai.

### Optimal

Path ka aage ka raasta uske text par aur is par depend karta hai ki wo silence par khatam hota hai ya nahi. Isliye do jod uske saare paths ki jagah lete hain. Silence dono jod pehle wale mein bhejta hai. Aakhri awaaz chalti rahe to doosra jod rehta hai. Nayi awaaz dono leti hai, ya aakhri awaaz ke barabar ho to sirf pehla, aur apna pair bonus ek baar paati hai. Ek text mein milne wale bachche jode jaate hain, phir sabse achhe kuch rehte hain.

## Code likho

Input padho, `hear` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T · beam · K) hai aur extra space O(beam · K) hai.

Aam galti: Aise text ko mita dena jo rakha bhi hai aur apne chhote text se naya bhi bana hai. Paths ke dono group asli hain.

**Texts ko rank karo, paths ko nahi, aur yaad rakho ki har text kaise khatam hota hai.**
