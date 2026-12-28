## Samasya

**Loans se lay aur badhat nikaalo, phir jo bacha uske andaazon ko wapas loans mein badlo.**

```text
Input            Output
1                1 2.000000
5 3 4            37.000000 19.000000 31.000000 45.000000
10 20 30 14 26
1 -2 0 3
```

Aakhri gap 6 hai, isliye aane wale gaps 7, 5, 5 aur 8 hain. Din 8 chaar din aage hai, aur usse ek season pehle din 5 hai, jo khud aane wala din hai aur jiski value 37 hai.

## Samasya samjho

- `n` dinon ki series mein `n - season` gaps aur `n - season - 1` badlaav hote hain.
- Gap ek season peeche dekhta hai; badlaav ek din peeche.
- Aane wali values mein decimals ho sakte hain aur wo negative bhi ho sakti hain.

> **Note:** Raaste mein kuch nahi khota, bas aakhri season aur aakhri gap sambhal kar rakho. Differences yahi do cheezein bhool gaye the.

## Hal tak pahuncho

### Example 1: hostel ki library

Season 2, loans 4, 10, 5, 13, aane wale badlaav 1, 0 aur 0. Gaps 1 aur 3 hain, isliye ek badlaav 2. Aane wale gaps 4, 4 aur 4 hain. Naye din 5 + 4 = 9, 13 + 4 = 17 aur 9 + 4 = 13 hain.

**Kyun ye example?** Teesra naya din pehle naye din par khada hai, aur zyada programs yahin fisalte hain.

### Brute force

Har badlaav ko chaar terms se likho aur sabse naye term ke liye hal karo. Har naye din par series copy karne mein lagbhag `h` guna `n` steps lagte hain.

### Optimal

Series ko ek season khiska kar khud se ghatao, gaps mil gaye; phir gaps ko ek din khiska kar khud se ghatao. Wapas jaane ke liye aakhri gap se shuru karo aur aane wale badlaav ek ek karke jodo; saare aane wale gaps mil jaate hain. Phir ek lamba array baayein se daayein bharo: har naya din uska gap plus ek season pehle ki value hai, jaani hui ho ya nayi.

## Code likho

Input padho, `change_and_back` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + h) hai aur extra space O(n + h) hai.

Aam galti: Har gap ko aakhri jaane hue season mein jodna. Ek season tak sahi dikhta hai; uske baad beech ki saari badhat chhoot jaati hai.

**Aakhri kadam pehle wapas karo, aur naye dinon ko naye dinon par khada hone do.**
