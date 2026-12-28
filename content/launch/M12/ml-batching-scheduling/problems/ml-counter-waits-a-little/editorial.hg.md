## Samasya

**Har insaan ka finish time do, jab group full hote hi ya aage wale ke `w` rukte hi nikalta hai.**

```text
Input             Output
1                 19 19 33 33 33 52
6 3 10 5 2
0 4 20 21 22 35
```

Group 1 tab nikalta hai jab 10 ka intezaar poora hota hai, group 2 isliye ki 22 par full hai, aur aakhri insaan ko 45 tak rukna padta hai.

## Samasya samjho

- Intezaar aane ke time se gina jaata hai, clerk ke free hone se nahi.
- Size sirf nikalne ke pal par tay hota hai.
- Group ke sab log ek hi time par khatam hote hain.

> **Note:** Bada `w` group ko behtar bharta hai aur har insaan ka kaam ghatata hai, par khaali din par sab bas zyada rukte hain.

## Hal tak pahuncho

### Example 1: busy clerk

`b` = 3, `w` = 4, `a` = 10, `c` = 1 aur arrivals 0, 6, 8, 13 lo. Pehla 4 par nikalta hai aur 15 par khatam. Doosra 10 par taiyaar hai, par clerk busy hai. 15 par teeno aa chuke hain aur saath nikalte hain: 15 + 10 + 3 = 28 par khatam.

**Kyun ye example?** Group 10 par do logon ke saath taiyaar tha aur 15 par teen ke saath nikla.

### Brute force

Ghadi chalao aur har millisecond rule dekho. Times 10^9 tak hon to ye kabhi khatam nahi hota.

### Optimal

Groups ke beech kuch nahi badalta, isliye kood jao. Aage wala `arrival + w` deta hai, aur number `b` wala insaan group full hone ka pal; taiyaar inmein se chhota hai. Taiyaar aur free mein se bade par niklo. Binary search ginti hai ki tab tak kaun aaya; `b` par kaato. Har round mein kam se kam ek insaan nikalta hai.

## Code likho

Input padho, `finish_times` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Taiyaar hone ke pal par log gin lena. Clerk late ho to unse zyada log saath ja sakte the.

**Taiyaar hona minimum hai, nikalna maximum hai.**
