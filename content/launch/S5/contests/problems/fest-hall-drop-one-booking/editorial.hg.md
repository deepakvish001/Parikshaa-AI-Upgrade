## Samasya

**Ek booking aise cancel karo ki din ka sabse lamba khaali stretch jitna ho sake utna lamba ho.**

```text
Input   Output
3 100   50 2
35 50
60 90
10 30
```

Start ke kram me bookings 3, 1, 2 hain. Aakhri wali booking 2 cancel karne par minute 50 ke baad sab free ho jaata hai.

## Samasya samjho

- Theek ek booking hatti hai, chahe kuch na mile.
- Overlap wali bookings ek doosre ko chhupa sakti hain, to ek hatane se shayad kuch free na ho.
- Din ki do deewarein hain, minute 0 aur minute `T`.

> **Note:** Start ke kram me kisi start se pehle ka free time sirf pehle wali bookings ke sabse der wale end par tika hai.

## Hal tak pahuncho

### Example 1: do chhoti bookings ke upar ek lambi booking

Din 0 se 100, bookings 0 se 100, 10 se 20 aur 30 se 40. Lambi wali cancel karo to free hisse 10, 10 aur 60 hain. Jawab 60, booking 1.

**Kyun ye example?** Lambi booking us gap ke bagal me nahi hai jise wo chhupa rahi thi. Sirf doosra bada end use dikhata hai.

### Brute force

Har booking cancel karke baaki merge karo aur naapo. Ek baar sort karne ke baad bhi 40000 bookings par ye 1.6 billion steps hain.

### Optimal

Start se sort karo. Chalte hue sabse bada end, wo kiska hai, aur doosra bada end rakho. Agle start par gap hai wo start minus sabse bada end, aur owner cancel ho to start minus doosra. Agar isi jagah wali booking cancel ho, to gap usse pehle ke sabse bade end se uske baad wale start tak hai. `T` ko ek aakhri start maano.

## Code likho

Input padho, `bestCancel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-hall-drop-one-booking-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf cancel hui booking ke padosiyon ko dekhna. Lambi booking apne door right ke gaps bhi dhak deti hai.

**Jab running maximum me se ek element hat sakta ho, to top do rakho.**
