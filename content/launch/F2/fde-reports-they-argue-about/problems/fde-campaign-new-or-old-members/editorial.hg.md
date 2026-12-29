## Samasya

**Logon ko unki sabse pehli payment ke month se group karo, aur dikhao ki 1, 2 aur 3 month baad kitne log pay kar rahe the.**

## Samasya samjho

Jhagda SQL ka nahi hai. Jhagda "naya" shabd ka hai. Agency numbers ginti hai, owner chehre. Is table me chehre ke sabse paas ki cheez phone number hai, jab spaces, hyphens aur country code hat jaayein.

> **Note:** Groups ki koi bhi table banane se pehle poochho: ek customer kya hai, aur kaun sa column yeh saabit karta hai? Unke software ki primary key aksar iska jawab nahi hoti.

## Hal tak pahuncho

**Kyun ye example?** Sample 2 chhota sa May offer hai. 4 naye numbers me se 1 purana member hai naye number ke saath, 1 ka phone nahi hai, aur 2 sach me naye hain. Un do me se ek ke paas April ka free pass tha, jo use April me nahi kheench sakta.

Steps:

1. Asli payments rakho jinka phone hai, aur phone saaf karo.
2. Har insaan ka pehla month nikaalo.
3. Har payment usse kitne month door hai, yeh naapo. Year × 12 + month se December 2025 se January 2026 ki doori 1 hai.
4. Har doori par distinct log gino.

Aakhri trap table ke kone me hai. June ke logon ka July abhi aaya hi nahi. Wahan 0 likhoge to owner samjhengi ki sab chale gaye.

## Code likho

`COUNT(DISTINCT CASE ...)` insaan ko ek baar ginta hai, chahe month me 3 receipts hon.

[[code-tabs]]

## Jaancho aur seekho

November me shuruaat, ek month me 2 payments, aur 3 numbers wala insaan test karo. **Time complexity:** `R` receipts ke liye `O(R log R)`.
