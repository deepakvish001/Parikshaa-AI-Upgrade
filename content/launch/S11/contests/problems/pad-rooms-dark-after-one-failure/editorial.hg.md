## Samasya

**Har room ke liye gino ki uske jalne par kitne doosre rooms ki bijli jaati hai.**

```text
Input   Output
6 5 1   4 3 1 0 0 0
1
1 2
2 3
3 4
4 2
3 5
```

Room 1 akela generator hai, to uske jalne se rooms 2 se 5 andhere me. Rooms 2, 3 aur 4 ring banate hain, par room 1 tak jaane ke liye sab room 2 se guzarta hai. Room 5, room 3 se latka hai.

## Samasya samjho

- Generator wala room jale to uska generator bhi jaata hai.
- Jin rooms me abhi bijli nahi, unhe kabhi nahi ginte.
- Jala hua room khud nahi ginte.

> **Note:** Saare generator rooms se juda ek extra point lo, to bijli hone ka matlab us point se juda hona hai.

## Hal tak pahuncho

### Example 1: do generators aur ek poonchh

Rooms 1 aur 2 me generator hain, dono room 3 se jude, aur room 4 room 3 se. Extra point 1 aur 2 se judta hai. 1 ya 2 hatane par doosra bachta hai. 3 hatane par sirf room 4 katta hai, to counts 0 0 1 0 hain.

**Kyun ye example?** Do sources extra point ke through ring banate hain, isliye koi bhi kamzor jagah nahi.

### Brute force

Har room hatao aur baaki generators se search karo. Ye lagbhag 5 billion steps hai.

### Optimal

Extra point se ek depth first search chalao. Child ki low value batati hai ki uska subtree tree line ke bina kitna upar chadh sakta hai. Child c ka low agar v ke entry time se kam nahi, to c ke subtree se extra point tak har raasta v se jaata hai, to us subtree ka size v me jodo. Warna subtree ke paas doosra raasta hai. Jin rooms tak search pahunchti hi nahi unme bijli thi hi nahi.

## Code likho

Input padho, `darkRooms` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pad-rooms-dark-after-one-failu-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: strict test lagana, ya sirf ek generator se search karna.

**Kai sources ko ek root banao, phir ye cut rooms ka saadharan sawaal hai.**
