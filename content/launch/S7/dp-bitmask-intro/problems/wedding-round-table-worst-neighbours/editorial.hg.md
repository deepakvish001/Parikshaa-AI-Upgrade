## Samasya

**Saare rishtedaaron ka aisa gola banao jiska sabse bura padosi joda jitna ho sake chhota ho.**

```text
Input   Output
3       7
0 4 7
4 0 2
7 2 0
```

Teen rishtedaaron ka ek hi gola hai. Usme teeno jode aate hain, to jawab sabse bada, 7, hai.

## Samasya samjho

- `q[i][j]` batata hai ki `i` ko `j` ke saath bithana kitna bura hai.
- Table gol hai, to aakhri aur pehla insaan bhi padosi hain.
- Gole ka sirf sabse bada level ginta hai, jod nahi.

> **Note:** Gole ko ghumane se seating wahi rehti hai, isliye person 1 ko shuruaat maan sakte hain.

## Hal tak pahuncho

### Example 1: do pakke jode

4 log lo jisme jode 1-2 aur 3-4 ka level 0, jode 1-3 aur 2-4 ka 6, aur baaki ka 8 hai. Gole 1, 2, 4, 3 me level 0, 6, 0, 6 aate hain, to sabse bura 6 hai. Baaki golon me level 8 wala joda aata hai.

**Kyun ye example?** Jawab na sabse sasta joda hai na sabse mehenga, isliye poora gola dekhna padta hai.

### Brute force

Person 1 ko tay karke baakiyon ka har order aazmao. 15 logon ke liye karib 87 billion gole hain.

### Optimal

`dp[mask][last]` us line ke sabse bure level ki sabse chhoti value hai jo person 1 se shuru hoti hai, theek `mask` ko bithati hai aur `last` par khatam hoti hai. Person `j` jodne par `max(dp[mask][last], q[last][j])` milta hai; minimum rakho. Ant me `last` aur person 1 ka joda bhi lo.

## Code likho

Input padho, `calmestTable` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wedding-round-table-worst-neig-run]]

Time complexity O(2^n · n^2) hai aur extra space O(2^n · n) hai.

Aam galti: levels ko jodna, jaise shortest round trip me karte hain. Yahan halka lamba gola us chhote gole se achha hai jisme ek bura joda ho.

**Jab raaste ki keemat uska sabse bada step ho, to wahi state chalti hai: plus ki jagah max lagao.**
