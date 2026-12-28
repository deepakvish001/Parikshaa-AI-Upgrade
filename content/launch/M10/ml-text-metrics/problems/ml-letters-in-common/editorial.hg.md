## Samasya

**Har typed line ko sahi line ke saamne 1 se `top` letters ke common tukdon se score do.**

```text
Input         Output
1             1.000000 0.800642
2 2 2
dhire chal
dhirechal
dheere chal
```

Pehli try mein sirf space ka farq hai, isliye score 1 hai. Doosri ka mean P 0.733333 aur mean R 0.819444 hai, aur beta 2 result ko R ki taraf kheenchta hai: 0.800642.

## Samasya samjho

- Spaces sabse pehle hatte hain, isliye tukde do words ki seema paar kar sakte hain.
- Jo order kisi ek line ke liye bahut lamba ho, wo chhod diya jaata hai, 0 nahi gina jaata.
- Pehle P aur R ka mean liya jaata hai; F ek hi baar nikalta hai.

> **Note:** Jis line ke har word mein ek chhoti galti ho, use word wale scores 0 dete hain. Letters ke tukde phir bhi dekh lete hain ki line lagbhag sahi hai, jo bahut saare word endings wali bhashaon ke liye achha hai.

## Hal tak pahuncho

### Example 1: gaadi ka gaana

Sahi `gaadi`, typed `gadi`, top 2, beta 1. Order 1: 4 common letters, P = 4/4, R = 4/5. Order 2: `ga`, `ad`, `di` common hain, P = 3/3, R = 3/4. Means 1 aur 0.775 hain, isliye F = 1.55 / 1.775 = 0.873239.

**Kyun ye example?** Chhoota hua letter sirf recall ghatata hai, kyunki jo type hua wo sab sahi hai.

### Brute force

Saare tukde likho aur barabar wale ek ek karke kaato. 20,000 letters aur 8 orders par ye arabon comparisons hain.

### Optimal

Har order ki ek dictionary line ke tukde ek hi baar mein gin leti hai. Sahi line saari tries ke liye sirf ek baar gini jaati hai. Ek try ke liye uske apne tukdon par do gintiyon mein se chhoti jodo. Bache hue orders ki ginti `top` aur dono lambaiyon mein sabse chhoti hai, isliye loop ke andar koi khaas case nahi bachta.

## Code likho

Input padho, `spelling_scores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(top · total letters) hai aur extra space O(top · L) hai.

Aam galti: Hamesha `top` se divide karna. Tab bina galti ke type hua chhota word bhi 1 se kam paata hai.

**Letters wo dekhte hain jo words nahi dekh paate, bas sirf sambhav orders hi gino.**
