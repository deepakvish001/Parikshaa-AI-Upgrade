## Samasya

**Har request ka kram se jawab do, aur kabhi teen maani hui bookings ek saath na chalne do.**

```text
Input    Output
6        YES
30 60    YES
80 100   YES
45 90    NO
50 55    YES
60 80    YES
20 40
```

Pehli do alag hain. Teesri dono se overlap karti hai, to 45-60 aur 80-90 bhar jaate hain. Chauthi 45-60 ke andar hai aur mana hoti hai. Paanchvi aur chhathi bhare tukdon se bachti hain.

## Samasya samjho

- Booking projector ko `start` se `end` tak rakhti hai, aakhri minute shaamil nahi.
- Requests ka kram matter karta hai aur badla nahi ja sakta.
- Mana ki hui request baad me kuch nahi rokti.

> **Note:** Ek saath do chalti hain. Dikkat sirf usi pal teesri se hai.

## Hal tak pahuncho

### Example 1: ek request jo do bookings se alag alag time par milti hai

2 se 6 maano, phir 9 se 12. Request 5 se 10 dono se overlap karti hai, par kisi ek pal me dono se nahi, to maani jaati hai aur bhare tukde 5-6 aur 9-10 hain. Request 6 se 9 unhe sirf chhooti hai, to wo bhi maani jaati hai. Ab request 8 se 10 me minute 9 aata hai, to mana.

**Kyun ye example?** Overlap wali bookings ginne se teesri request galat mana ho jaati, to isse pata chalta hai ki asal me kya check karna hai.

### Brute force

Har request ke liye maani hui bookings ki har jodi try karo aur dekho teeno ka koi minute common hai ya nahi. 3000 requests par ye billions checks hain.

### Optimal

Teesri booking wahin fail hoti hai jahan pehle se do chal rahi hain. To wo tukde doosri list me rakho. Request unme se kisi se overlap kare to mana karo aur kuch mat badlo. Warna har maani hui booking ke saath uska common hissa ek naya bhara tukda hai. Unhe jodo, phir booking jodo. Har request par dono lists ek baar chalti hain.

## Code likho

Input padho, `acceptBookings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-two-projectors-booking-run]]

Time complexity O(n²) hai aur extra space O(n) hai.

Aam galti: check karte karte hi shared tukde jodna, jisse mana hui request ke nishaan reh jaate hain.

**Yaad rakho kahan pehle se bhara hai, aur pehle check karo, phir likho.**
