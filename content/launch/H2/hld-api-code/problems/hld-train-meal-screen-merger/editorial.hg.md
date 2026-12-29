## Samasya

**Har chahiye service ko ek baar call karo, uski zaroorat jitni jaldi ijaazat de, aur deadline tak jo aaya wo lautao, har kami ke kaaran ke saath.**

```text
Input
2
{"fields":["kitchen.dishes","trip.delay","offers.best"],"needs":{"kitchen":"trip.station"},"deadline":300,"services":{"trip":{"ms":120,"data":{"station":"Nagpur","delay":12}},"kitchen":{"ms":180,"data":{"dishes":"thali"}},"offers":{"ms":90,"data":{"best":20}}}}
{"fields":["kitchen.dishes","trip.delay","offers.best"],"needs":{"kitchen":"trip.station"},"deadline":300,"services":{"trip":{"ms":130,"data":{"station":"Itarsi","delay":0}},"kitchen":{"ms":180,"data":{"dishes":"poha"}},"offers":{"ms":90,"data":null}}}

Output
calls kitchen(dishes<-Nagpur) offers(best) trip(delay,station)
300 whole
kitchen.dishes thali
trip.delay 12
offers.best 20
calls kitchen(dishes<-Itarsi) offers(best) trip(delay,station)
300 partial
kitchen.dishes null late
trip.delay 0
offers.best null failed
```

Trip 120 par station ke saath jawab deti hai, kitchen ko 180 aur chahiye aur wo 300 par taiyaar hai, theek samay par. Offers unke saath-saath chalte hain aur alag samay nahi lete.

## Samasya samjho

- Alag-alag services ek saath chalti hain, isliye unke samay jude nahi. Sirf chain me judte hain.
- Koi field screen ko nahi, sirf ek service ko chahiye ho sakta hai. Wo laaya jaata hai aur screen par nahi aata.
- `late`, `failed` aur `skipped` app ko batate hain ki kya kare: thodi der me phir pooche, kharaabi dikhaye, ya dene wali service dekhe.

> **Note:** Jaise hi kisi ka intezaar nahi bachta, screen chali jaati hai, chaahe deadline abhi door ho.

## Hal tak pahuncho

### Example 1: ek failure jo samay bachati hai

Deadline 500 hai. Trip 40 par fail hoti hai, kitchen ko station chahiye, aur offers 90 par jawab dete hain. Kitchen skip hoti hai, aur screen 90 par taiyaar hai, ek offer aur do nishaan wali kamiyon ke saath.

**Kyun ye example?** 500 tak rukne se kuch aur nahi milta: koi call raaste me nahi hai.

### Brute force

Milliseconds ki ghadi chalao aur har kadam par saari services dekho. 5000 ki deadline matlab teen chhote jod ke liye 5000 kadam.

### Optimal

Pehle har service ke naam jama karo, aur needs ke peeche chalo, taaki ek call sab kuch le aaye. Phir har service ka hisaab ek baar karo aur nateeja rakho: dene wali ka nateeja lo, usi pal se shuru karo, `ms` jodo, deadline se milao. Screen ka samay in sab ke ant me sabse bada hai, aur late wali ke liye `deadline` ginte hain.

## Code likho

Input padho, `screen` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(fields) per screen hai aur extra space O(fields) hai.

Aam galti: Har service ko uski apni shuruaat se poori deadline dena. Tab teen ki chain teen deadlines leti hai, aur yatri khaali screen dekhta rehta hai.

**Poori screen ki ek ghadi, har service ko ek call, aur har kami me ek kaaran.**
