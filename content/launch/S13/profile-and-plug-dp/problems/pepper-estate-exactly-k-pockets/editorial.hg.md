## Samasya

**Sabse zyada profit wali connected estate nikaalo jo theek `k` pockets ko band karti hai.**

```text
Input    Output
3 3 1    16
5 2 -4
1 -9 3
2 6 1
```

Sirf beech wala plot pocket ho sakta hai, aur iske liye uske chaaron taraf ke aathon plots khareedne honge. Unka sum 16 hai.

## Samasya samjho

- Khareede plots sirf sides se judte hain. Baaki plots konon par bhi chhoote hain.
- Jo group khet ke kinare tak pahunchta hai wo pocket nahi hai.
- Estate me kam se kam ek plot chahiye, isliye jawab negative ho sakta hai.

> **Note:** Chhoone ke ye do tareeke ek doosre se mel khaate hain: sides se judi ring ko kone se paar nahi kiya ja sakta.

## Hal tak pahuncho

### Example 1: 3 by 3 khet, pehle bhara hua, phir khaali jagah ke saath

3 by 3 khet ke nau plots khareedo. Chaar baar naye plot ke upar aur left wale plots ek hi group ke hain, par har baar diagonal wala bhi khareeda hua hai: 0 pockets. Ab beech wala chhodo. Ye sirf aakhri plot par hota hai, aur uska diagonal, yaani beech wala, khareeda nahi hai: 1 pocket.

**Kyun ye example?** Isse dikhta hai ki faisla diagonal kyun karta hai.

### Brute force

Plots ke saare sets try karo. Wo `2^140` hain.

### Optimal

Plot by plot chalo. Aakhri `c` plots ke groups, diagonal wala plot, aur har pocket count ke liye best profit rakho. Agar plot nahi khareeda, to uske upar wale group ka ek aur plot border par hona chahiye. Agar khareeda, to wo upar aur left wale groups ko jodta hai. Agar wo pehle se ek group the aur diagonal wala plot khareeda nahi hai, to naya pocket banta hai. Jab border par sirf ek group ho, tab estate yahin khatam ho sakti hai.

## Code likho

Input padho, `bestPurchase` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pepper-estate-exactly-k-pocket-run]]

Time complexity O(r · c · S · k), S ≤ 700 border states hai aur extra space O(S · k) hai.

Aam galti: har band ring ko ginna. Bhara hua 2 by 2 block bhi band ring hai, par uske andar kuch nahi.

**Holes ek local pal par bante hain, isliye unhe wahin gino.**
