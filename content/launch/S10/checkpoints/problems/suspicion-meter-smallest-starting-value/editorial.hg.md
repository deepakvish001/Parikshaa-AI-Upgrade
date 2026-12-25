## Samasya

**Bags ki range ke liye wo sabse chhoti start value batao jo g ya usse upar khatam ho.**

```text
Input      Output
4 5 10     4
4 -7 5 8   0
2 1 3 6    -1
2 1 4 10   0
2 2 2 4
1 2 -1
2 1 3 6
```

10 ke dial par bags 4, −7, 5 kisi bhi start 3 tak ko 5 bana dete hain. Start 4 se 8, 1, 6 milta hai. To 6 ke liye sabse chhota start 4 hai.

## Samasya samjho

- Dial har ek bag ke baad kaatta hai, sirf ant me nahi.
- Start bada hone par ant ki value kabhi chhoti nahi hoti.
- `-1` matlab `H` se shuru karke bhi fail.

> **Note:** Katne ki wajah se sirf scores ka sum kuch nahi batata.

## Hal tak pahuncho

### Example 1: do bags

H = 10 aur scores 6 aur −8 lo. Pehla min(10, s + 6) hai, doosra max(0, v − 8). Dono milkar start s ko min(2, max(0, s − 2)) par bhejte hain. To target 2 ko s = 4 chahiye, aur target 3 namumkin hai.

**Kyun ye example?** Yahan dial ke dono sire kaam karte hain, aur phir bhi jodi ki shakal saral rehti hai.

### Brute force

Start binary search karke range dobara chalana: har sawal par karib 16 guna 20000 steps, 20000 sawalon ke liye bahut slow.

### Optimal

Ek bag "d jodo, 0 aur H me clamp karo" hai. Pehle block A, phir block B lagao: adds jud jaate hain, aur A ke floor aur ceiling B ke add se khisakte hain aur B se clamp hote hain. Result ki shakal wahi rehti hai. Segment tree blocks ko left se right kram me jodta hai, point update ke saath. Range block ke liye: g ceiling se upar ho to -1, g floor tak ho to 0, warna max(0, g − add).

## Code likho

Input padho, `smallestStarts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:suspicion-meter-smallest-start-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: right side ke nodes ulte kram me jodna. Ye blocks commute nahi karte.

**Agar ek kism ke do step milkar usi kism ka ek step banein, to segment tree unhe sambhal sakta hai.**
