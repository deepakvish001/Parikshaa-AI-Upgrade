## Samasya

**Aisi booking pairs gino jo zyada se zyada w minute door hon aur jinke fares ka jod m ka multiple ho.**

```text
Input       Output
5 10 5      2
8 1 3 9 6
6 7 3 7 4
```

Minute se sort karne ke baad fare 3 ko fare 7 milta hai, aur fare 6 ko fare 4. Aakhri fare 7, fare 3 ke 6 minute baad hai, yaani window ke bahar.

## Samasya samjho

- Input ka kram maayne nahi rakhta, sirf minutes rakhte hain.
- Fare wali condition sirf har fare ke `m` se remainder par depend karti hai.
- Answer karib 20 billion tak ja sakta hai, jo 32-bit integer me nahi aata.

> **Note:** Theek `w` minute purani booking bhi partner hai.

## Hal tak pahuncho

### Example 1: ek chhota din aur ek late booking

m = 6, w = 3 aur bookings (1, 2), (2, 4), (4, 10), (9, 2) lo. Pehli kuch nahi jodti. Fare 4 ko remainder 2 chahiye aur ek milta hai. Fare 10 ko bhi remainder 2 chahiye aur minute 1 wali booking milti hai, jo 3 minute door hai. Aakhri wali ko window khaali milti hai. Answer 2 hai.

**Kyun ye example?** Isme window aage sarakti dikhti hai, aur do bookings ko ek hi partner milta hai.

### Brute force

Bookings ke saare pairs check karo, ya sort karke window ki har pehle wali booking dekho. 200000 bookings par ye karib 20 billion checks hain, jo bahut slow hai.

### Optimal

Minute se sort karo. Bookings par chalo, aur w minute ke andar wali sabse purani booking ka pointer rakho. Ek array window ki bookings ke remainders ginta hai. Remainder r wale naye fare ke partners ka remainder (m − r) mod m hota hai, to wo count jodo, phir r daalo. Har booking window me ek baar aati aur ek baar jaati hai.

## Code likho

Input padho, `countPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fare-pairs-within-waiting-wind-run]]

Time complexity O(n log n + m) hai aur extra space O(n + m) hai.

Aam galti: aakhri modulo bhool jaana, jisse r ke 0 hone par chahiye remainder m ban jaata hai.

**Window ke liye sort karo, jod ke liye remainders gino, aur total 64 bit me rakho.**
