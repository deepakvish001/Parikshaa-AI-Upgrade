## Samasya

**Har tracked train ki total deri rakho aur poochhne par teen sabse late dikhao.**

```text
Input            Output
10               12301 12015 12952
delay 12015 10   12015 12301 12952
delay 12301 25   12301 12952 12627
delay 12952 10
board
delay 12015 20
delay 12627 5
board
arrive 12015
board
arrive 999
```

12301, 25 minute late hai, 12015 aur 12952, 10, to board par 12301, 12015, 12952 hai. 20 minute aur judne par 12015 sabse aage aa jaati hai.

## Samasya samjho

- Train ke pahunchne tak deri judti rehti hai.
- Kram deri ke hisaab se bade se chhota, phir train number chhote se bada.
- Board sirf padhta hai; kuch hatata nahi.

> **Note:** Deri ko minus sign ke saath rakhne se ek hi badhta kram dono rules sambhal leta hai.

## Hal tak pahuncho

### Example 1: teen trains aur ek overtake

Deri: train 5 ko 8, train 2 ko 8, train 9 ko 3. Board par 2, 5, 9 hai. Train 9 ko das aur do: uske 13 hue aur wo aage hai, to 9, 2, 5.

**Kyun ye example?** Isme ek tie hai aur ek train jo aakhri se pehli ban jaati hai.

### Brute force

Sirf map rakho, aur har board par saari tracked trains sort karo. 100000 trains aur bahut boards me ye billions of steps hai.

### Optimal

Map batata hai ki ek train kitni late hai. `(-delay, train)` pairs ka ordered set batata hai ki sabse late kaun hai. Train badalne ke liye purani deri dekho, wahi pair erase karo, phir naya insert karo. Arrival dono se hatata hai. Board set ke pehle teen elements chalta hai, jo tay ginti ke steps hain. Har message O(log n) ka hai.

## Code likho

Input padho, `lateBoard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:three-most-delayed-trains-boar-run]]

Time complexity O(q log n) hai aur extra space O(n) hai.

Aam galti: map update karna aur set me sirf insert karna. Purana pair reh jaata hai aur train do baar dikhti hai.

**Jab key badle, use ordered set se nikaalo aur wapas daalo.**
