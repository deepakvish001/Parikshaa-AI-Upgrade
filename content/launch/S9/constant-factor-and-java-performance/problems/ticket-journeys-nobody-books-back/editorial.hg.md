## Samasya

**Wo bookings gino jinki ulti booking kisi ne nahi ki, aur wo station jode jinme dono taraf booking hai.**

```text
Input   Output
5       2 1
10 20
20 10
10 30
40 20
10 20
```

10 se 20 aur 20 se 10 ek dusre ka jawab hain, to 10 aur 20 ek two-way joda banate hain. Isi jode ki teesri booking se kuch nahi badalta. 10 se 30 aur 40 se 20 ki ulti booking nahi hai.

## Samasya samjho

- Booking ek disha hai: 10 se 20 aur 20 se 10 alag hain.
- Lonely bookings ko ginta hai, to repeat dobara ginte hain.
- Two-way station jodon ko ginta hai, to repeat ek baar ginte hain.

> **Note:** Codes 10^9 tak jaate hain, to unhe array ki position nahi bana sakte.

## Hal tak pahuncho

### Example 1: dono taraf repeats

Bookings lo 3 se 4, 3 se 4, 5 se 6, 6 se 5 aur 6 se 5. 4 se 3 kisi ne book nahi kiya, to 3 se 4 ki dono copies lonely hain. 5 aur 6 ke beech dono taraf bookings hain aur wo ek joda dete hain. Jawab 2 aur 1 hai.

**Kyun ye example?** Dono numbers repeats ko alag tarah se ginte hain, aur ye example dono dikhata hai.

### Brute force

Har booking ke liye saari bookings me ulti booking dhoondho. 40000 bookings par ye karib 1.6 billion comparisons hain.

### Optimal

Safar ko ek number likho, `src · 2^30 + dst`. `dst`, `2^30` se chhota hai, isliye alag safar ko alag number milta hai. Sabko set ya sorted array me daalo. Har booking ke liye `dst · 2^30 + src` dhoondho. Na mile to lonely me 1 jodo. Mil jaye to jode ko chhota code pehle rakh kar store karo, aur aakhir me alag alag stored numbers gino. Ek long, pair object ya text key se bahut sasta hai.

## Code likho

Input padho, `oneWayBookings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ticket-journeys-nobody-books-b-run]]

Time complexity O(n log n) or O(n) on average hai aur extra space O(n) hai.

Aam galti: bahut chhota shift. Tab do alag safar ek hi number le lete hain.

**Do chhote integers se ek long banta hai, aur ek long ko hash ya sort karna sasta hai.**
