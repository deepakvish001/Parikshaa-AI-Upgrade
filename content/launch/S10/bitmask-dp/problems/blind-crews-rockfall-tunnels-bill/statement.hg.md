Saari `n` band tunnels saaf karne ki sabse chhoti expected total fee batao.

- `m` crews hain. Crew `j` ek din ke `fee` rupaye leta hai aur uske paas tunnels ki ek list hai.
- Bulaya gaya crew apni list ki **ek tunnel random chunta hai**, barabar chance, aur use saaf karta hai.
- Crew pehle check nahi karta: tunnel pehle se saaf ho to din bekaar, paise phir bhi lagte hain.
- Har shaam tum dekhte ho kaunsi tunnels saaf hain, phir agle din ka crew chunte ho. Ek crew baar-baar bulaya ja sakta hai.

**Sabse achhe chunaav ke saath sab saaf hone tak ki sabse chhoti expected total fee batao.**

Function `cheapestClearing(n, crews)` likho (Python aur C me: `cheapest_clearing`) jo ise lautaye. Koi tunnel kisi list me na ho to `-1` lautao.
