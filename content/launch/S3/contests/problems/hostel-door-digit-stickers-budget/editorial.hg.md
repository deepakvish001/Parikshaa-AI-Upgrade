## Samasya

**Har sawaal ke liye gino ki kitne kamron par number lag sakta hai aur kitne stickers bachte hain.**

```text
Input   Output
3       4 1
8 7     1 2
100 5   8 1
95 20
```

Room 8 se 7 stickers ke saath rooms 8, 9, 10 aur 11 ko 1, 1, 2 aur 2 lagte hain, yaani kul 6, aur 1 bachta hai.

## Samasya samjho

- Kamre ko utne stickers lagte hain jitne uske number me digits hain.
- Kamre kram se liye jaate hain, to mehenga kamra chhod nahi sakte.
- Values 32 bits se aage jaati hain.

> **Note:** 10^15 stickers ho to kamron ko ek ek karke nahi dekh sakte.

## Hal tak pahuncho

### Example 1: do digits se teen digits par jaana

Room 97 se 14 stickers ke saath shuru karo. Rooms 97, 98 aur 99 ko 2 lagte hain, kul 6, aur 8 bachte hain. Rooms 100 aur 101 ko 3 lagte hain, aur 2 bachte hain. Room 102 ko 3 chahiye, to jawab 5 kamre aur 2 stickers hai.

**Kyun ye example?** Isme pehla group adhoora hai aur daam bhi badalta hai.

### Brute force

Kamre par kamra number lagao aur digits ghatao. Ek sawaal me karib 10^14 steps lag sakte hain.

### Optimal

`d` digits wale saare kamre `10^d` se neeche hain. Abhi wale kamre se us group me `10^d - room` kamre hain, aur stickers se `s // d` ban sakte hain. Chhota number lo. Group khatam nahi hua to ruk jao. Warna `10^d` se `d + 1` digits ke saath aage chalo. Aise groups zyada se zyada karib 16 hain.

## Code likho

Input padho, `labelRooms` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-door-digit-stickers-bud-run]]

Time complexity O(number of digits) for one question hai aur extra space O(1) hai.

Aam galti: digits floating point logarithm se ginna, ya pehle group ko poora maan lena.

**Jab bahut saari cheezon ka daam ek jaisa ho, to poore group ka hisaab ek saath karo.**
