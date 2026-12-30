## Samasya

**Aise notes rakho jo samay ya views se khatam hote hain, aur har text ko ek baar store karo, jab tak kisi live note ko uski zaroorat ho.**

```text
Input                Output
10                   added
add 0 a hello 10 2   added
add 1 b hello 5 0    1 5
sweep 1              hello
open 2 a             hello
open 3 a             none
open 4 a             1 5
sweep 4              kept
keep 5 b 2           0 0
sweep 7              none
open 7 b
```

4 par note `a` khatam hai, par `b` ka text wahi hai, isliye shelf par abhi 1 text hai. 7 par `b` bhi khatam hota hai aur shelf khaali hai.

## Samasya samjho

- Note chhoti cheez hai: naam, expiry, bache hue views, aur ek text ka number.
- Text ki apni koi expiry nahi. Wo tab tak rehta hai jab tak uske users ki ginti 0 se upar hai.
- `open` ki jaanch student se kiya vaada nibhati hai; sweep sirf jagah wapas deta hai.

> **Note:** Note hatane ka kaam har wajah ke liye ek hi method kare. Tab users ki ginti kisi ek jagah galat nahi hogi.

## Hal tak pahuncho

### Example 1: heap me ek purani jodi

`x` 0 par life 4 ke saath aata hai, aur 1 par `keep` uski expiry 9 karta hai. Heap me 4 aur 9 hain. 5 ka sweep 4 wali jodi nikaalta hai, `x` ko dekhta hai, expiry 9 paata hai, aur use rehne deta hai. 9 ka sweep doosri jodi nikaalta hai aur `x` ko jaane deta hai.

**Kyun ye example?** Heap sirf batata hai ki kab dekhna hai. Khatam hua ya nahi, ye note khud batata hai.

### Brute force

Saare notes list me rakho aur har call me har ek ko dekho. 10000 lines par ek sweep ke liye 10000 tak rows, chahe ek hi note khatam hua ho.

### Optimal

Text se number tak ka dict ek jaisa text turant dhoondh leta hai, aur har number ki ginti batati hai ki use kab drop karna hai. Har `add` aur `keep` par heap me jodi daalo, purani ko kabhi mat dhoondho. Sweep wo jodiyan nikaalta hai jinka samay aa gaya, aur note ko dekhta hai.

## Code likho

Ek `Notes` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log q) per call on average hai aur extra space O(q) hai.

Aam galti: Pehle khatam hone wale note ke saath hi text drop kar dena. Alag texts wale tests paas ho jaate hain, aur phir kisi student ko khaali page milta hai.

**Notes khatam hote hain, texts sirf gine jaate hain: text tab drop karo jab koi uski taraf ishaara na kare.**
