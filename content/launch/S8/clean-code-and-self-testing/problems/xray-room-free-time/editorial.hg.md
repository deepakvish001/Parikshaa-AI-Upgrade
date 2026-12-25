## Samasya

**Room ka kul khaali time aur sabse lamba khaali hissa nikaalo.**

```text
Input      Output
4 10 100   40 20
30 60
0 20
70 80
40 50
```

Start ke kram me busy point 20, 60, 60, 80 hota hai. Gaps 10 aur 10 hain, aur 80 se 100 wala aakhri hissa 20 hai. Jawab 40 aur 20.

## Samasya samjho

- Bookings sorted nahi hain aur overlap ho sakti hain.
- Khulne ke time ke bahar wala waqt nahi gina jaata.
- Jo booking theek wahin khatam ho jahan agli shuru ho, wahan gap nahi.

> **Note:** Khulne ke time deewaron jaise hain. Har booking ko unke andar kaatne se kai special cases khatam ho jaate hain.

## Hal tak pahuncho

### Example 1: lambi booking ke andar ek chhoti

Time 0 se 20, bookings 1 se 15, 2 se 3 aur 17 se 18. Pehli ke baad busy point 15 hai, aur doosri ke baad bhi 15. Gaps 1, 2 aur phir aakhri 2 hain. Total 5, sabse lamba 2.

**Kyun ye example?** Andar wali booking busy point ko peeche nahi kheenchni chahiye.

### Brute force

Time ko har booking ke kinare par kaato aur har tukde par saari bookings dekho. 40000 bookings par ye arbon checks hain.

### Optimal

Har booking ko khulne ke time tak kaato aur khaali walon ko chhodo. Start ke kram me, booking `busy_until` ke baad shuru ho to wo antar khaali hissa hai. Phir `busy_until` ko apne aur end me se bade par le jao. Loop ke baad `end` tak ka hissa bhi khaali hai.

## Code likho

Input padho, `freeTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:xray-room-free-time-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `busy_until = r` likhna, jo andar wali bookings par toot jaata hai.

**Start se sort karo, bada end lo, aur aakhri hissa check karo.**
