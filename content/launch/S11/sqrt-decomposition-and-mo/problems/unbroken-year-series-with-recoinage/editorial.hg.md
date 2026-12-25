## Samasya

**Exchanges ke beech section me saalon ki unbroken series gino.**

```text
Input         Output
6 6           2
5 7 6 9 5 2   1
2 1 4         1
2 1 3         1
1 4 8         3
2 1 5
2 2 2
2 4 6
```

Trays 1 se 4 me saal 5, 7, 6 aur 9 hain. Saal 5, 6, 7 ek series banate hain aur 9 doosri.

## Samasya samjho

- Sirf alag-alag saal maayne rakhte hain, har saal ke kitne coins hain ye nahi.
- Series wahan khatam hoti hai jahan agla saal nahi hai.
- Exchange baad ke saare sawaalon ke liye line badal deta hai.

> **Note:** Series ki ginti un maujood saalon ki ginti hai jinka pichhla saal gayab hai.

## Hal tak pahuncho

### Example 1: ek gap jo bhar jaata hai

Saal 2 4 6 lo. Teen series hain. 6 ko 3 se badlo: saal 2, 4 aur 3 hain, aur ek series banate hain. 3 ne 2 wali aur 4 wali series jod di, to ginti giri, aur 6 ke jaane se ek aur ghati.

**Kyun ye example?** Isme ginti ke dono badlav dikhte hain: judna aur gayab hona.

### Brute force

Har sawaal par saalon ka set banao aur wo saal gino jinka pichhla saal gayab hai. 30000 sawaalon me har ek par 30000 trays, bahut slow.

### Optimal

Har saal ke liye rakho ki window me uske kitne coins hain. Ginti 0 se 1 ho to series 1 ghata maujood padosi saal jitni badhti hain; 1 se 0 ho to utni hi ghatti hain. Offline solve karo: har sawaal left sira, right sira aur usse pehle ke exchanges ki ginti ka triple hai. n^(2/3) size ke blocks se sort karo aur teeno ko hilao. Window ke andar ka exchange purana saal nikaalta aur naya jodta hai. Python me saalon ke set bade integers hain, trays ke har block ka ek, jo OR se judte hain.

## Code likho

Input padho, `seriesCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:unbroken-year-series-with-reco-run]]

Time complexity O(n^(5/3)) hai aur extra space O(n + V) hai.

Aam galti: time ko sirf aage badhana. Sorted order time me peechhe bhi kudta hai, to har exchange ko purana saal yaad rakhna padta hai.

**Values ke runs sirf do padosiyon se badalte hain.**
