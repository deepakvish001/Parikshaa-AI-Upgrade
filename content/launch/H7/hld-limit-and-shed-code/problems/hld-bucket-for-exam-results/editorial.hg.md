## Samasya

**Har request ke liye tay karo ki student ka apna bucket uska cost de sakta hai ya nahi, aur nahi to student kitna ruke.**

```text
Input           Output
7               ravi served
3 1 2           ravi wait 2
ask 0 ravi 2    meena served
ask 0 ravi 2    ravi served
ask 0 meena 3   ravi served
ask 2 ravi 2    ravi wait 2
ask 8 ravi 3
ask 8 ravi 1
```

`ravi` 0 par apne 3 me se 2 tokens deta hai aur 1 bachta hai. Wahi request phir aaye to 1 token aur chahiye, aur usme 2 seconds lagte hain. `meena` par iska koi asar nahi.

## Samasya samjho

- Size wo burst hai jo student ek saath bhej sakta hai. Rate wo hai jo use lambe samay me milta hai.
- Mana ki gayi request kuch nahi badalti, isliye besabr student ko alag se saza nahi milti.
- Wait student ke app ko batata hai ki kab lautna hai, isliye use har second try nahi karna padta.

> **Note:** Koi timer bucket nahi bharta. Jis bucket ke baare me koi na pooche, us par koi kaam nahi hota.

## Hal tak pahuncho

### Example 1: token ke hisse

`size` 1, `tokens` 2, `seconds` 7 lo. Token ke 7 hisse hain, aur ek second 2 jodta hai. Bucket 0 par khaali hota hai. 1 par usme 2 hisse hain, 5 kam hain, aur 5 / 2 upar ko round karke wait 3 hai. 3 par 6 hisse hain: wait 1. 4 par wo 7 hisson se bhara hai.

**Kyun ye example?** Yahan koi bhi akela second poora token nahi laata. Jo code har request par round karta hai, wo is student ko hamesha mana karta rahega.

### Brute force

Saari serve hui requests rakho aur bucket ko fractions ke saath phir chalao. 1 student ki 2000 requests par ek jawab ke liye 2000 tak kadam lagte hain.

### Optimal

Unit aisi chuno ki saare number poore hon: `seconds` hisson ka 1 token. Ek second `tokens` hisse jodta hai, request ka cost `cost * seconds` hai, aur upar ki had `size * seconds`. Har student ka level aur pichhli baar ka samay rakho. Request par tab se aaye hisse jodo, had par kaato, aur tulna karo. Wait hai kam pade hisse, `tokens` se divide karke, upar ko round.

## Code likho

Ek `Buckets` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per request hai aur extra space O(users) hai.

Aam galti: Refill ko neeche poore tokens tak round karna aur samay aage badha dena. Student jitni jaldi pooche, utne zyada hisse phenke jaate hain, isliye asli rate waade se kam ho jaata hai. Float me yahi galti chhup jaati hai: jo jod 1 hona chahiye wo zara sa kam nikalta hai.

**Ek level aur ek samay yaad rakho, poore hisson me gino, aur bucket ko na timer chahiye na rounding.**
