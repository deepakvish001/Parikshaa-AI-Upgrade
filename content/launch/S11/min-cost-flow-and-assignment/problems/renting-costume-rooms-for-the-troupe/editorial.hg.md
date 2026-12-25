## Samasya

**Kiraye ke rooms chuno aur har actor ko ek room do, kiraya aur fare ka total sabse chhota rakhte hue.**

```text
Input    Output
3 3      14
5 5 20
2 2 3
1 9 4
2 8 4
9 1 4
```

Room 1 aur 2 me teen actors ke liye chaar jagah hain. Kiraya 10 aur best fares 4, to 14.

## Samasya samjho

- Room ka kiraya ek hi baar lagta hai, chahe ek actor use kare ya chhe.
- Room ki jagah tay karti hai ki usme kitne actors aa sakte hain.
- Saari jagah mila kar n se kam ho to -1 print karo.

> **Note:** Flow edge har unit ka paisa leta hai. Ek baar wala kiraya edge par nahi baithta.

## Hal tak pahuncho

### Example 1: do kiraye, teen actors

Room 1 ka kiraya 30, jagah 6 aur fare 0. Room 2 free hai, jagah 3 aur fare 9. Sirf room 2 use karne me 27 lagte hain. Room 1 me 30. Kiraya har jagah me baantne par room 1 sasta lagta, 5 per actor, par teen actors ko bhi poora 30 dena padta hai.

**Kyun ye example?** Per actor kiraye ka hissa is par hai ki kitne actors aayenge, jo pehle se pata nahi.

### Brute force

Har actor ke liye har room try karo aur use hue rooms ka kiraya jodo. 24 actors par ye naamumkin hai.

### Optimal

Rooms ke zyada se zyada 256 sets hain. Ek set ke liye kiraya constant hai. Har chune hue room ki cap[j] copies ko columns, actors ko rows aur fares ko cost banao. Sabse sasta assignment best fares deta hai. Kam jagah wale sets chhod do aur kiraya plus fare ka sabse chhota lo. Khali reh jaane wala room sirf mehenga padta hai, to galat jeet nahi sakta.

## Code likho

Input padho, `cheapestRooms` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:renting-costume-rooms-for-the-run]]

Time complexity O(2^m · n² · S), S the number of places hai aur extra space O(n · S) hai.

Aam galti: sab rooms khol kar fare se rakhna aur sirf use hue rooms ka kiraya dena.

**Ek baar wali costs ko enumerate karo aur per actor costs assignment par chhodo.**
