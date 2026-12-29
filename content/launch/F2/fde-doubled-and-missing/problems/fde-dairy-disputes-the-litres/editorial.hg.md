## Samasya

**Har van ko uske litres aur toll do, aur har trip theek ek baar gino.**

## Samasya samjho

Dono numbers alag size par rehte hain. Litres ek trip ke liye ek baar likhe jaate hain. Toll har booth ke liye ek baar likha jaata hai. Join dono ko saath rakhne ke liye trip ki row ko har booth ke liye copy kar deta hai.

> **Note:** Toll sahi tha, isliye kisi ne query par shak nahi kiya. Join ke baad ek sum sahi aur uske paas wala galat ho sakta hai.

## Hal tak pahuncho

Van V14 ka 1 trip hai, 2000 litres ka, aur 3 booths par toll 6500, 4000 aur 6500. **Kyun ye example?** Ye Lalitha ki apni shikayat hai, aur itna chhota hai ki har joined row dikh jaaye.

Join se 3 rows banti hain, har ek me 2000 litres. Unka sum 6000 hai, aur `COUNT(*)` bhi 3 trips kehta hai. Ab pehle toll jodo: trip 1 ki ek row bani, 17000 ke saath. Ek row se ek row join karne par 2000 litres, 17000 paise, 1 trip.

`SUM(DISTINCT litres)` bhi yahan 2000 deta hai, isliye logon ko pasand aata hai. 1200 litres ke 2 trips ho to wo 2400 ki jagah 1200 kehta hai.

## Code likho

CTE har trip ki ek row banata hai. `LEFT JOIN` bina toll wale trips ko rakhta hai, aur `COALESCE` unke NULL ko 0 banata hai.

[[code-tabs]]

## Jaancho aur seekho

Barabar load wali van, bina toll ka trip aur khoyi hui slip check karo. Kisi bhi join ka jaldi wala test: join se pehle aur baad ki rows gino; number badha to koi sum bhi badha ho sakta hai. **Time complexity:** `e` events aur `t` trips par ek ek pass, saath me grouping, lagbhag `O((e + t) log(e + t))`.
