## Samasya

**Sirf kuch pool threads se ek doosre par tike stalls kaise lagayein, ready walon ko saath saath chalate hue?**

```text
Input      Output
4 2        5 16 17 55
-1 0 0 2
5 1 2 4
```

Stall 0 pehle chalta hai. Wo stalls 1 aur 2 pool ko deta hai, aur stall 2 baad mein stall 3 deta hai. Har value parent ki value ka teen guna plus apna cost hai.

## Samasya samjho

- `parent[i]` wo ek stall hai jo pehle khatam hona chahiye, isliye stalls trees banate hain.
- Sirf values print hoti hain, isliye parents ko maanne wala koi bhi order wahi line deta hai.
- Wait karta pool thread doosra kaam nahi kar sakta.

> **Note:** child ka number parent se chhota ho sakta hai, isliye number order mein submit karna safe nahi.

## Hal tak pahuncho

### Example 1: ulti likhi chain

Stalls 0, 1, 2 ke parents 1, 2, -1 aur pool mein do threads lo. Teeno submit karke har ek parent ka wait kare to stall 0 aur 1 dono threads le lete hain aur stall 2 kabhi shuru nahi hota. Sirf stall 2 submit karo, wo 1 submit kare aur 1 phir 0, to wait ki zarurat hi nahi.

**Kyun ye example?** isme dikhta hai ki cycle na hone par bhi bhara hua pool deadlock ho jaata hai.

### Brute force

Ek thread mein trees ghoomna sahi values deta hai par ek baar mein ek stall lagta hai, aur pool bekaar rehta hai.

### Optimal

Children ki list banao. Roots submit karo. Har task parent ki value padhta hai, jo ready hai kyunki parent ne hi use submit kiya, apni value rakhta hai, children submit karta hai aur `n` ke `CountDownLatch` ko count down karta hai. Calling thread latch par wait karke array return karta hai. Submit karne se parent ka write child ko dikhta bhi hai.

## Code likho

Input padho, `setUp` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: pool task ke andar `Future` ya latch ka wait karna. Jab tak pool mein khaali threads hain chalta hai, khatam hote hi atak jaata hai.

**Fixed pool mein task tab submit karo jab wo chal sake, na ki jab uska pata chale.**
