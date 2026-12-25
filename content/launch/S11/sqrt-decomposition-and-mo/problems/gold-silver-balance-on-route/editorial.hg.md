## Samasya

**Do rooms ke beech har raaste par wo saal gino jinke gold aur silver coins barabar hain.**

```text
Input         Output
6 4           1
1 2 1 3 3 4   1
GGSGSG        0
1 1 2 2 3     0
4 5
1 6
1 4
3 6
```

Raaste 4, 2, 5 par saal 3 ek baar gold me aur ek baar silver me hai, aur saal 2 ek baar gold me. To ek saal balance me hai.

## Samasya samjho

- Dono sire wale rooms raaste ka hissa hain.
- Jis saal ka raaste par koi coin nahi, wo nahi gina jaata.
- Raaste sirf poochhe jaate hain, kuch badalta nahi.

> **Note:** Saal ka balance do aadhe hisson ke jawab jodkar nahi milta, isliye raaste ke coins ginne hi padte hain.

## Hal tak pahuncho

### Example 1: entrance ke neeche do shaakhayein

Rooms 2 aur 3 room 1 ke neeche hain. Tour 1, 2, 2, 3, 3, 1 hai. 2 se 3 ka raasta 2 ke exit se 3 ki entry tak ka hissa hai: rooms 2 aur 3. Room 1, jahan raasta mudta hai, chhoot gaya hai aur use jodna padega. 1 se 3 ka raasta hissa 1, 2, 2, 3 hai, jahan room 2 do baar aata hai aur cancel hota hai.

**Kyun ye example?** Isme dono tarah ke raaste dikhte hain, extra room ke saath aur bina.

### Brute force

Har raaste par chalo aur gino. Raaste me 30000 rooms ho sakte hain aur raaste 25000 hain, bahut slow.

### Optimal

Har room ko entry aur exit par likho, 2n jagahon ki line. Agar u, v ke upar hai to raasta u ki entry se v ki entry tak ka hissa hai. Warna u ke exit se v ki entry tak, aur saath me mod wala room, jo heavy paths se milta hai. Hisson ko Mo order me sort karo. Har step room toggle karta hai: bahar hai to coin jodo, andar hai to nikaalo. Har saal ke liye ek number rakho, gold ki badhat guna 65536 jama kul coins; saal balance me tab hai jab ye 0 se bada aur 65536 se chhota ho.

## Code likho

Input padho, `balancedYears` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gold-silver-balance-on-route-run]]

Time complexity O((n + q) · √n) hai aur extra space O(n + q) hai.

Aam galti: mod wala room bhool jaana, ya do baar aane wale room ko dono baar jodna.

**Tour aur toggle milkar paths ko hisse bana dete hain.**
