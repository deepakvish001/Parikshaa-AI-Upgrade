## Samasya

**Parts, readers, hold aur refresh aise chuno ki koi part zyada busy na ho, screen taaza rahe, crash me kam votes jaayein, aur bill budget me rahe.**

```text
Input
2
{"votes": 6000, "servers": 50, "write_ms": 5, "read_ms": 20, "max_age_ms": 1000, "max_loss": 25, "part_price": 40, "reader_price": 30, "budget": 110}
{"votes": 6000, "servers": 50, "write_ms": 5, "read_ms": 20, "max_age_ms": 1000, "max_loss": 0, "part_price": 40, "reader_price": 30, "budget": 270}

Output
{"parts": 2, "readers": 1, "hold_ms": 200, "refresh_ms": 700}
busy:ok age:ok loss:ok cost:ok
null
no design
```

200 ms ka sabr 6000 writes ko 250 kar deta hai, isliye 2 parts kaafi hain. Bina sabr ke usi show ko 45 chahiye.

## Samasya samjho

- Hold, refresh aur round time ek hi cake ke teen tukde hain, `max_age_ms` ke. Ek ko bada karo to doosron me se kam hota hai.
- Part par writes ka sirf ek hissa aata hai, par har round use poora padhta hai. Baantne se sirf writes me madad milti hai.
- Zyada readers parts ko shaant nahi karte. Wo sirf round ko chhota karte hain.

> **Note:** Server har `hold_ms` me apna jod likhta hai, chahe usme ek hi vote ho. Servers bahut hon aur votes kam, to thodi der rokne se writes badhte hain, ghatte nahi.

## Hal tak pahuncho

### Example 1: age ko baantna

Maan lo `max_age_ms` 1000 hai, write 5 ms leta hai, read 20 ms, aur 40 servers aur 2 parts hain jo 40 ms me padhe jaate hain. Hold 200 par har second 200 writes hain, har part par 500 ms. Refresh ko 700 milta hai, jisse 28.6 ms aur lagte hain. Part 528.6 ms busy hai, aur ye tikta hai.

**Kyun ye example?** Hold 100 par 400 writes hote, har part par 1000 ms. Thoda aur sabr 2 aur parts ke barabar tha.

### Brute force

Ek ke andar ek chaar loops: 100 parts, 20 readers, 51 holds aur 100 refreshes, yaani ek case ke 1 crore se zyada design.

### Optimal

Parts, readers aur hold tay karo. Lamba refresh parts ko kam busy karta hai aur age ke siwa kisi zaroorat ko nahi chhoota. Isliye age jitna de utna sabse lamba lo; chautha loop gaya. Hold ke liye aisa niyam nahi hai: lamba hold writes ghatata hai par refresh ko chhota karta hai. Isliye loss jitna de wahan tak har hold aazmao. Parts aur readers ke loop budget rokta hai.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(parts · readers · holds) hai aur extra space O(1) hai.

Aam galti: Ek baar me ek number set karna. Pehle sabse lamba hold, phir bache hue se refresh: refresh itna chhota ho jaata hai ki akele readers hi parts ko busy rakhte hain.

**Counter ko baantna kaam ko likhne walon se padhne walon par daalta hai, isliye dono ka size saath me tay karo.**
