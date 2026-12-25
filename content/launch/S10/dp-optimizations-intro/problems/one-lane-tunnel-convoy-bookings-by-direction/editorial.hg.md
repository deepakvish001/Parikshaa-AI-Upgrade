## Samasya

**Aisi bookings accept karo jo takrayein nahi, direction badalne par extra intezaar ke saath, taaki pay sabse zyada ho.**

```text
Input       Output
4 3         12
0 4 5 0
4 8 4 0
5 9 6 1
11 14 3 0
```

Teen uphill convoys ek ke baad ek chalte hain aur 12 dete hain. Downhill wala unke saath nahi aa sakta kyunki wo bahut jaldi shuru hota hai.

## Samasya samjho

- Har booking apne time par li jaati hai ya chhodi jaati hai.
- `gap` minute ka intezaar sirf alag direction wale convoys ke beech hai.
- Plan me sirf padosi check karne hain: door wale convoys aur bhi pehle khatam hote hain.

> **Note:** Ek sorted list kaafi nahi, kyunki dono directions ke liye aakhri allowed end time alag hai.

## Hal tak pahuncho

### Example 1: ek booking ke do allowed times

Maano gap 4 hai aur ek nayi downhill booking minute 20 par shuru hoti hai. Downhill convoy uske pehle aa sakta hai agar wo minute 20 ya pehle khatam hua. Uphill convoy ko minute 16 ya pehle khatam hona chahiye. To ek booking do alag sawaal poochhti hai.

**Kyun ye example?** Isse pata chalta hai ki plans ko direction ke hisaab se alag kyun rakhte hain.

### Brute force

End time se sort karo aur har booking ko saari pehle wali se milao. 30000 bookings par ye karib 450 million jodiyan hain.

### Optimal

Bookings ko end time ke kram me lo. Har direction ke liye end times ki list rakho aur saath me us entry tak ka best total. Booking ke liye apni direction me start se aur doosri me start − gap se binary search karo. Dono me se bada total aur pay milakar uska total hai. Use apni list me jodo. Jo bhi booking uske pehle aa sakti hai wo uske start tak khatam ho chuki hai, to process ho chuki hai.

## Code likho

Input padho, `bestPay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-lane-tunnel-convoy-booking-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har time ke liye sirf ek best plan rakhna. Doosra best plan us direction me khatam ho sakta hai jo agli booking ko chahiye.

**Jab intezaar type par depend kare, to har type ka apna sorted prefix maximum rakho.**
