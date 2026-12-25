## Samasya

**Naam, dash aur department ke pehle `w` characters `w + 1` bytes ke buffer mein rakho.**

```text
Input            Output
2                [Kiran-sound]
20 Kiran sound   [Farah-lig]
9 Farah light
```

`Kiran-sound` mein 11 characters hain aur 20 mein aa jaate hain. `Farah-light` mein bhi 11 hain, isliye `w` 9 hone par aakhri do chhoot jaate hain.

## Samasya samjho

- Buffer ka ek byte `\0` ke liye hai.
- Cut naam ke andar, dash ke baad, ya department ke andar pad sakta hai.

> **Note:** koi bhi library call nahi jaanti ki buffer kitna bada hai.

## Hal tak pahuncho

### Example 1: naam jo badge bhar deta hai

`w` 3 lo aur naam `Asha`. `strncpy` `A`, `s`, `h` copy karke bina `\0` ke ruk jaata hai, isliye `badge[3] = '\0'` haath se likhte hain. Bachi jagah `3 - 3` yaani zero hai, to dono appends kuch nahi jodte. Badge `Ash` hai.

**Kyun ye example?** yahi wo case hai jisme string ka ant hi nahi hota.

### Brute force

Characters ek ek karke rakho, pehle naam se, phir dash, phir department, aur `w` par ruk jao. Ye sahi hai aur koi library nahi chahiye.

### Optimal

Naam ke zyada se zyada `w` characters copy karo aur `badge[w]` ko `\0` karo. Ab `strlen(badge)` safe hai, aur `w - strlen(badge)` khaali jagah ki ginti hai. Is limit ke saath `strncat` se dash jodo, phir khaali jagah dobara nikaalo aur department jodo. `strncat` jo jodta hai uske baad apna `\0` khud likhta hai, aur limit sirf jode gaye characters ginti hai, isliye byte `w` ke aage kuch nahi jaata.

## Code likho

Input padho, `make_badge` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t * 100) hai aur extra space O(1) hai.

Aam galti: `strncat` ki limit mein `w` dena, jaise wo buffer ka size ho.

**`strncpy` shayad terminate na kare, aur `strncat` ki limit bachi hui jagah hai, buffer ka size nahi.**
