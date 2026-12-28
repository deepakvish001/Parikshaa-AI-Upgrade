## Samasya

**Blanks wale batch par recurrent cell aise chalao ki blanks na last state badlein na mean.**

```text
Input     Output
2         0.363399 0.562497
2 3 1 1   0.000000 0.000000
1 0 1     0.761594 0.000000 0.761594 0.000000
0 0 0
1 99 0
7 7 7
1
0.5
0
1 2 1 2
0 1
50 0.5
2 -2
0 1
1 0
0 1
```

Case 1 ki pehli line mein do asli words hain, isliye mean (0.761594 + 0.363399) / 2 hai; beech ka 99 koi nishaan nahi chhodta.

## Samasya samjho

- Mask ek jagah ke liye ek number hai; state ki poori row par lagane ke liye uska shape `(N, 1)` chahiye.
- Last state matlab aakhri asli word ke baad ki state, blanks chahe kahin hon.
- Khaali line apne shuruaati zeros rakhti hai.

> **Note:** Blank ka input zero kar dena kaafi nahi hai. State phir bhi `U` se multiply hogi, `b` se khiskegi aur dobara dabegi.

## Hal tak pahuncho

### Example 1: beech mein gap wali line

W = 1, U = 1, b = 0 lo aur jagahen 0.5, blank, 0.5. Pehla word tanh(0.5) = 0.462 deta hai. Blank 0.462 ko rakhta hai. Aakhri word tanh(0.962) = 0.745 deta hai. Mean (0.462 + 0.745) / 2 = 0.604 hai.

**Kyun ye example?** Beech ka gap dikhata hai ki state ko rakhna aur mitaana aage alag jawab dete hain.

### Brute force

Har line par akele chalo aur uske blanks chhod do. Ye sahi hai, par 500 lines, 60 jagahen aur 96 state numbers par plain Python bahut der lagata hai.

### Optimal

Sirf jagahon par loop chalao. Saari lines ki nayi state ek saath nikaalo, phir mask se har row ke liye nayi ya purani chuno. Yahi chunaav, purani state ki jagah 0 ke saath, running sum mein jaata hai. Ant mein har row ko uski asli jagahon ki ginti se divide karo, kam se kam 1 lekar, taaki khaali line 0 de.

## Code likho

Input padho, `hush_padding` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N T H (D + H)) hai aur extra space O(N T H) hai.

Aam galti: Width T se divide karna. Tab chhoti lines ka mean bahut chhota aata hai, aur model words ki jagah line ki lambai seekhta hai.

**Hisaab sabka karo, phir mask tay kare ki kaun badlega.**
