## Samasya

**Har sawaal ke liye dono servers me se ek achha jawab lao, doosre ko tabhi poocho jab pehla dheema ho ya fail ho, aur apne peeche safai karo.**

```text
Input                Output
4                    0 a send 1
50                   30 a done 120
a 0 30 120 40 121    100 b send 1
b 100 90 85 21 84    150 b send 2
c 200 10 bad 25 60   171 b cancel 1
                     171 b done 84
                     200 c send 1
                     210 c send 2
                     235 c done 60
```

`b` me copy 2, 50 ms baad shuru hokar bhi pehle aati hai, 171 par. Us pal copy 1 baahar hai, isliye cancel hoti hai. `c` me 210 ka fail hona hi copy 2 bhejne ka ishaara hai.

## Samasya samjho

- Fail hona bhi ek khabar hai: uske baad pehle server se kisi cheez ka intezaar nahi.
- Jo copy fail ho chuki ya bheji hi nahi gayi, use cancel nahi karna.
- Ring hamesha aati hai. Uska ab bhi matlab hai ya nahi, ye sirf tumhari state batati hai.

> **Note:** Ek hi pal wala niyam sirf calls ka kram tay karta hai. State sahi ho to code ki kisi line ko barabar samay ke baare me nahi poochna padta.

## Hal tak pahuncho

### Example 1: dono copies fail

`delay` 20 lo. Copy 1, 0 par aur copy 2, 20 par jaati hai. Copy 2, 25 par fail: copy 1 baahar hai, isliye ruko. Copy 1, 40 par fail: copy 2 bheji ja chuki aur kuch baahar nahi, isliye `None` se finish. Copy 1, 40 par height laati to wahi jeetti, aur cancel karne ko kuch na hota.

**Kyun ye example?** Ek hi baat, fail hona, alag alag nateeje deti hai: doosri copy bhejo, ruko, ya haar maan lo. Kya baahar hai aur kya bheja gaya, wahi tay karta hai.

### Brute force

Line ke numbers se poori kahani nikal sakti hai: copy 2 kab jaati hai, dono kab jawab dete hain, kaun pehle hai. Par asli program ko jawab ke samay pehle se pata nahi hote.

### Optimal

Har khule sawaal ke liye baahar gayi copies rakho, aur ye ki copy 2 bheji gayi ya nahi. Jawab sabse pehle apni copy ko set se nikaalta hai. Fail ho to copy 2 bhejo agar nahi bheji, phir set khaali na ho to ruko. Baaki har haal me set me jo hai use cancel karo, sawaal bhulao aur finish karo.

## Code likho

Ek `Hedger` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per call hai aur extra space O(open questions) hai.

Aam galti: Kisi bhi pehle jawab ko jeetne dena. Bimaar server aksar bahut jaldi fail hota hai, isliye uska turant error har baar theek server ko hara deta, aur doosri copy haalat aur kharab kar deti.

**Doosri copy der se bhejo, pehla achha jawab lo, aur wahi cancel karo jo sach me abhi baahar hai.**
