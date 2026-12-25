## Samasya

**Wo jodiyan gino jinki classes apne sabse chhote corridor se ek doosre ko chunti hain.**

```text
Input   Output
4 4     1
1 2 3
2 3 5
3 4 6
4 1 8
```

Room 1 ki lengths 3 aur 8 hain, to wo 2 ko chunta hai. Room 2 ki 3 aur 5 hain, to 1 ko. Room 3, 2 ko aur room 4, 3 ko chunta hai. Sirf 1 aur 2 ki jodi mutual hai.

## Samasya samjho

- Har class sabse chhote corridor se ek padosi chunti hai.
- Barabar length par chhota room number jeetta hai.
- Jodi tabhi ginti hai jab choice dono taraf ho, aur ek hi baar.

> **Note:** Length wala corridor weighted edge hai. Length ko padosi ke saath store karte hain.

## Hal tak pahuncho

### Example 1: ek chhota path jisme tie hai

Corridors 1-2 length 7, 2-3 length 4 aur 3-4 length 4 lo. Room 1, 2 ko chunta hai. Room 2, 3 ko. Room 3 ke do corridors length 4 ke hain, to wo chhota number 2 chunta hai. Room 4, 3 ko. Sirf rooms 2 aur 3 partner hain.

**Kyun ye example?** Room 3 ka tie jawab badal deta hai.

### Brute force

Har room ke liye saare corridors padhkar uska sabse chhota dhoondho. 100000 rooms aur 40000 corridors par ye karib 4 * 10^9 steps hain.

### Optimal

Har room ka ek best offer rakho. Corridor padhte waqt uski length aur doosra room dono siron ko offer karo. Pehle length milao, phir room number. Aakhir me har room `u` ke liye dekho ki chune hue room ne `u` ko chuna ya nahi. Tabhi gino jab chuna hua number `u` se bada ho.

## Code likho

Input padho, `mutualPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:the-nearest-room-that-agrees-run]]

Time complexity O(n + m) hai aur extra space O(n) hai.

Aam galti: tie par pehla corridor rakhna, ya har jodi do baar ginna.

**(weight, neighbour) pairs compare karo, to tie ek hi step me sambhal jaata hai.**
