## Samasya

**Naya version step dar step kholo, aur jaise hi koi step zyada galtiyan dikhaye, band karo.**

```text
Input
1
{"steps": [5, 20, 100], "need": 60, "limit": 10, "first_day": 0, "days": [{"came": 400, "bad": 50}, {"came": 1200, "bad": 50}, {"came": 400, "bad": 100}, {"came": 300, "bad": 50}, {"came": 500, "bad": 50}]}

Output
{"next": 100, "shares": [5, 5, 20, 100, 100]}
```

Step 5 ko 60 complaints tak pahunchne mein do din lagte hain. Step 20 par theek 10 percent hataayi gayi, jo limit se zyada nahi hai, isliye aakhri step shuru hota hai.

## Samasya samjho

- Ginti ek step ki hoti hai. 5 percent ke achhe din 50 percent ke baare mein kam batate hain.
- Kam complaints achhi khabar nahi hai. Wo koi khabar hi nahi.
- Weekend sirf upar jaana rokta hai, neeche jaana kabhi nahi.

> **Note:** Desk ko har subah batao ki aaj kaunsa share laga hai. Jo log galtiyan sudhaarte hain unhe pata hona chahiye ki wo faisla bhi kar rahe hain.

## Hal tak pahuncho

### Example 1: ek shaant sheher

Steps 5 aur 100, need 30, din ki 200 complaints. Naya version din mein 10 dekhta hai. Do din baad 20 hain, kam; teen din baad 30, sab theek, aur chautha din 100 par chalta hai.

**Kyun ye example?** Akela ek din kabhi 30 tak nahi pahunchta.

### Brute force

Har din ko uske step ke saath diary mein likho, aur har shaam maujooda step ke saare din shuru se jodo. 120 dinon mein ye karib 7000 jod hain; sahi hai aur check karna aasaan.

### Optimal

`steps` mein apni jagah aur do jod rakho. Din ke baad unme jodo. `need` se kam ho to chalte raho. `limit` se zyada ho to baaki saare din 0 par chalao. Warna agla step ho aur kal weekend na ho, to use lo aur dono jod 0 kar do.

## Code likho

Input padho, `open_slowly` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d) per case hai aur extra space O(1) hai.

Aam galti: Jab weekend step ko rok raha ho tab jod ko 0 kar dena. Jin dinon mein ruke wo isi step ke hain aur ab bhi dikha sakte hain ki step kharab tha.

**Upar dheere aur sirf achhe dinon mein jao; neeche turant aur kisi bhi din.**
