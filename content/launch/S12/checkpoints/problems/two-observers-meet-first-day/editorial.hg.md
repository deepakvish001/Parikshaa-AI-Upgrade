## Samasya

**Starting offices ke har pair ke liye wo pehla din batao jab dono observers ek hi office me hon.**

```text
Input             Output
8 3               3
2 3 4 5 3 7 8 4   2
1 6               0
2 7
6 6
```

Office 1 aur 6 se observers din 3 par saath office 4 pahunchte hain. 2 aur 7 se din 2 par, aur 6 aur 6 se din 0 par hi saath hain.

## Samasya samjho

- `nxt[i]` office `i` ka ek hi order hai, jo kabhi badalta nahi.
- Dono ko ek hi din ek hi office me hona chahiye.
- Jawab kabhi `n` se bada nahi hota.

> **Note:** Har raasta aakhir me ek loop me jata hai. Ek loop me alag jagah wale do observers wo doori hamesha rakhte hain.

## Hal tak pahuncho

### Example 1: ek loop me jaate do chhote raaste

Offices 1 se 5 ke orders 3, 3, 4, 5, 4 hain. 1 aur 2 se shuru karo. Din 1 par dono office 3 me hain, to jawab 1. Ab 1 aur 3 se shuru karo: offices (3,4), (4,5), (5,4) aate hain, aur kabhi match nahi hote.

**Kyun ye example?** Isme ek meeting loop se pehle hai aur ek pair sirf ek doosre ke peeche ghoomta hai.

### Brute force

Har sawaal me dono observers ko din-ba-din n din tak chalao. Sabse bade input par ye ek billion se zyada steps hain.

### Optimal

Agar observers din d par ek office me hain, to baad ke har din bhi saath honge. Isliye din pehle "alag" aur phir "saath" me bante hain. 2^j din ki jump tables banao. Sabse bade j se neeche aao aur jab jump ke baad bhi alag hon tab dono ko jump karao. Uske baad ek aur chaal unhe milani chahiye. Agar nahi milati to wo kabhi nahi milte. Jawab jump kiye din plus 1 hai.

## Code likho

Input padho, `firstMeeting` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-observers-meet-first-day-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: ye maan lena ki raaste cross hote hain to wo mil gaye, jabki us office par wo alag din pahunchte hain.

**Jo baat ek baar sach ho kar sach rehti hai, uska pehla din doubling jumps se dhoondo.**
