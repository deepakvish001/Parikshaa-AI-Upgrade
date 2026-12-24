## Samasya

**Har bell ke liye batao ki peon theek us minute par us room me ho sakta hai ya nahi.**

```text
Input   Output
5 4 5   NYYYN
1 2
2 3
3 4
4 2
1 3
1 5
3 2
3 3
5 4
```

Room 1 ka ek hi corridor hai, room 2 tak. Wapas aane me even minutes lagte hain, jab tak wo loop 2, 3, 4 na ghoome, jo aane-jaane ke saath 5 minute leta hai.

## Samasya samjho

- Use har minute chalna hai, ruk nahi sakta.
- Corridor jaakar lautna 2 minute leta hai aur kuch nahi badalta.
- Odd corridors wala loop parity badalne deta hai.

> **Note:** Isliye har room ke liye sirf sabse jaldi even minute aur sabse jaldi odd minute matter karte hain.

## Hal tak pahuncho

### Example 1: ek line aur aakhir me triangle

Rooms 1-2-3 aur triangle 3-4-5 lo. Room 1 minute 0 par milta hai, phir minute 2 par. Sabse jaldi odd wapsi 1, 2, 3, 4, 5, 3, 2, 1 hai, yaani 7 minute. To room 1, minute 5 wali bell `N` hai, aur minute 9 wali `Y`.

**Kyun ye example?** Ek hi room ke do sabse jaldi time hain, har parity ka ek.

### Brute force

Mumkin rooms ka set minute-dar-minute chalao. `t` 10^9 tak aur kai bells ke saath ye kabhi khatm nahi hota.

### Optimal

(room, minute ki parity) ko ek jagah maano aur (1, even) se in jagahon par search karo. Har corridor parity ulti karta hai. Bell `Y` hai jab `t` ki parity wala sabse jaldi arrival ho aur `t` se bada na ho, kyunki bache minute aage-peechhe chalkar bitaye ja sakte hain. Room 1 me corridor na ho to wo hil nahi sakta, to sirf room 1 ka minute 0 mumkin hai.

## Code likho

Input padho, `canBeThere` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:peon-in-the-room-at-the-exact-run]]

Time complexity O(n + m + q) hai aur extra space O(n + m) hai.

Aam galti: sirf shortest doori rakhkar parity milana. Odd loop ka lamba raasta doosri parity deta hai.

**Steps theek ginti me hon par jode me bitaye ja sakein, to state me parity rakhkar search karo.**
