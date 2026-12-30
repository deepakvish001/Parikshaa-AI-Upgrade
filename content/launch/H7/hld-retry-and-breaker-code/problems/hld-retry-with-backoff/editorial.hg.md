## Samasya

**Ek reading bhejo, aur call ko badhte aur bikhre hue intezaar ke saath tabhi dohrao jab error apne aap jaa sakta ho.**

```text
Input                         Output
4                             can1 ok calls 0 60 300 end 310
100 500 4                     can2 ok calls 310 end 325
50 20 100
can1 busy:10 lost:200 ok:10
can2 ok:15
```

`can1` pehli dono calls me aise fail hota hai jo theek ho sakta hai. Intezaar 100 ka aadha aur 200 ka paanchva hissa hai, isliye calls 0, 60 aur 300 par shuru hoti hain.

## Samasya samjho

- `busy` aur `lost` is pal ki baat karte hain. Thodi der baad wahi call chal sakti hai.
- `wrong` aur `barred` reading ya booth ki baat karte hain. Wahi call hamesha wahi jawab degi.
- `limit` calls ginta hai, retries nahi: 4 ho to zyada se zyada 3 intezaar.

> **Note:** Jitter numbers sirf isliye diye gaye hain ki tests dohraye jaa sakein. Asli booth unhe random chunta hai.

## Hal tak pahuncho

### Example 1: bijli jaane ke baad ek booth

`base` 40, `cap` 100, `limit` 4 aur har baar jitter 50 lo, aur 0 ms ki calls jo sab fail hoti hain. Poore intezaar 40, 80 aur 100 hain, isliye asli 20, 40 aur 50. Calls 0, 20, 60 aur 110 par shuru hoti hain.

**Kyun ye example?** Teesra poora intezaar 160 hota, use 100 par kaata gaya. Cap na ho to retry 10 kai minute baad aata, jab office kab ka theek ho chuka hota.

### Brute force

Timetable kaagaz par nikal sakta hai: aakhri call dhoondho, phir intezaar jodo. Jaanch ke liye achha hai, par asli booth ko statuses pehle se pata nahi hote.

### Optimal

Loop se pehle ek baar call karo. Phir har retry par pehle poocho ki status dobara koshish ke laayak hai ya nahi. Ho to double karo, cap par kaato, jitter wala hissa lo, ruko aur call karo. Loop `limit` − 1 baar chalta hai, isliye aakhri call ke baad intezaar ho hi nahi sakta.

## Code likho

Input padho, `deliver` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(limit) per reading hai aur extra space O(1) hai.

Aam galti: Jitter ke baad cap par kaatna. Numbers ek jaise dikhte hain, par jab doubled samay cap se bahut upar ho, to lagbhag har booth theek `cap` rukta hai. Tab saare booth ek hi pal lautte hain, aur jitter isi ko rokne ke liye tha.

**Office ko aaram dene ke liye intezaar badhao, bheed todne ke liye use bikhrao, aur jo call safal ho hi nahi sakti use mat dohrao.**
