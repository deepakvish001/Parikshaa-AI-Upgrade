## Samasya

**Har call se pehle batao ki dono limits mein jagah hai ya nahi, aur na ho to kaunsi rokti hai aur kitni der.**

```text
Input
1
{"per_minute": 5, "per_day": 100, "asks": [[36000, 4], [36010, 3], [36020, 1], [36060, 3]]}

Output
[{"go": true}, {"full": "minute", "go": false, "wait": 50}, {"go": true}, {"go": true}]
```

Minute 4 texts leta hai, 3 aur refuse karta hai, phir bhi 1 le leta hai. Chalis second baad naya minute shuru hota hai.

## Samasya samjho

- Refuse hui call dono mein se kisi ginti mein nishaan nahi chhodti.
- Dono bhare hon to din ka naam aata hai, kyunki minute khatam hone se fayda nahi hoga.
- Minute dono time zones mein ek hi pal shuru hote hain, kyunki 19,800 second poore minute hain. Din nahi.

> **Note:** Time zone ko ek hi jagah rakho. Kisi doosre desh ka customer gate use kare to sirf wahi number badlega.

## Hal tak pahuncho

### Example 1: 05:35 wali chetavani

Limit din mein 500 hai. India mein 01:00 baje 480 texts jaate hain. 05:35 par 30 wali call refuse hoti hai: UTC mein paanch minute pehle naya din shuru hua, India mein wahi din hai aur 20 ki jagah hai.

**Kyun ye example?** 05:30 ke turant baad ke refusal bataate hain ki din UTC mein gina ja raha hai.

### Brute force

Har accept hui call rakho aur har baar usi minute aur din wali jodo. Sahi hai, par list din bhar badhti rehti hai.

### Optimal

Ek ginti minute ki rakho aur ek din ki, dono apne window ke number ke saath. Number badle to ginti 0 se. Pehle din se poocho, phir minute se, aur tabhi dono mein `n` jodo.

## Code likho

Ek `Gate` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per ask hai aur extra space O(1) hai.

Aam galti: Din ki ginti mein tab jod dena jab minute abhi mana kar sakta hai. Baadh mein script baar baar poochti hai, aur din un texts se bhar jaata hai jo kisi ko mile hi nahi.

**Pehle har limit dekho, phir sab mein gino ya kisi mein nahi.**
