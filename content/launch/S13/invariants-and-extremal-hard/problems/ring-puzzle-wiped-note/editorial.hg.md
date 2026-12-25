## Samasya

**Di hui haalat se note se mel khaane wali saari haalaton tak ki sabse chhoti dooriyan jodo.**

```text
Input   Output
2       18
100     34
??1
0101
?1?0
```

Haalat 100 line par jagah 1 hai. Ring 3 on wali haalatein jagah 4 se 7 hain, dooriyan 3, 4, 5, 6, jod 18. Haalat 0101 jagah 12 hai, aur mel khaane wali jagah 2 se 5 milkar 34 deti hain.

## Samasya samjho

- String ka pehla letter ring 1 hai, jo hamesha badal sakti hai.
- `q` mite hue letters ho to `2^q` sheets hain.
- Mel khaane wali jagah di hui jagah ke dono taraf ho sakti hain.

> **Note:** Har haalat me zyada se zyada do moves hain: ring 1, aur pehli on ring ke baad wali ring.

## Hal tak pahuncho

### Example 1: dono taraf mel khaane wali jagah

2 rings lo. Chalne ke kram me haalatein 00, 10, 11, 01 hain, jagah 0 se 3. 11 se note `?0` ke liye jagah 0 aur 1 mel khaati hain: 2 + 1 = 3. Note `0?` ke liye jagah 0 aur 3 mel khaati hain: 2 + 1 = 3, ek ek dono taraf.

**Kyun ye example?** Doosre case me sign wale fark ek doosre ko kaat dete.

### Brute force

Saari haalaton me level by level dhoondho. n rings ki 2^n haalatein hain, 25 rings ke baad ye namumkin hai.

### Optimal

Jagah ka bit i, rings i se n ka XOR maano. Ek move jagah me 1 jodta hai, doosra 1 ghatata hai, to doori ek fark hai. Sabse neeche ke bit se upar jaate hue mel khaane wale neeche ke hisson ki ginti aur jod rakho, bit i ke 0 aur 1 dono ke liye. Fixed ring apne upar ke bit se agla bit tay karti hai, aur miti hui ring dono chalne deti hai. Phir upar ke bit se di hui jagah ke saath neeche chalo. Miti hui ya na milne wali ring par jo group alag hota hai wo poora bada hai ya poora chhota, to uska jod sahi sign ke saath jodo. Pehli na milne wali ring par ruk jao.

## Code likho

Input padho, `totalMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ring-puzzle-wiped-note-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: dooriyon ki jagah sign wale fark jodna.

**Jab moves ek line banate hain, to haalaton ko number do aur numbers se gino.**
