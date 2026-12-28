## Samasya

**Har test item ke m-gram positions mein se training pages mein dekhe gaye ka hissa nikaalo, zyada wale flag karo, aur saare items aur saaf items par accuracy batao.**

```text
Input              Output
1                  2 0.750000000 0.500000000
2 4 2 50           0.666666667 0.500000000 0.000000000 0.000000000
5 10 11 12 13 14
3 20 21 22
1 4 10 11 12 99
1 3 21 22 30
0 3 5 6 7
1 2 7 8
```

Item 1 ke jode (10, 11), (11, 12), (12, 99) hain; pehle do page 1 mein hain, isliye 2/3 aur flag. Item 2 mein 2 mein se 1 hit, theek 50 ke mark par. Do saaf items mein 2 mein 1 sahi hai.

## Samasya samjho

- Overlap positions ginta hai, isliye dohraya m-gram har baar ginta hai.
- Training m-grams kabhi ek page se agle page mein paar nahi jaate.
- Koi saaf item na ho to clean accuracy -1 hai.

> **Note:** Bade models ki reports apne test sets ko isi tarah jaanchti hain: agar saaf score poore score se kaafi kam ho, to model padh nahi raha tha, kuch had tak yaad kar raha tha.

## Hal tak pahuncho

### Example 1: sports page se bana quiz

m = 2, pages (1 2 3) aur (4 5). Item 4 5 6 3 ke jode (4 5) dekha, (5 6) nahi, (6 3) nahi: 1/3. Item 3 4 5 mein (3 4) page ke ant ke paar hai, nahi dekha, aur (4 5) dekha: 1/2.

**Kyun ye example?** Ye page boundary ka rule dikhata hai.

### Brute force

Pages ke liye tuples ka set aur item positions par chalna: lagbhag 300,000 tuple banane, jo plain Python ek second ke aas paas mein kar leta hai.

### Optimal

Pages jodo, shifted slices par m baar c = c · 1000 + agla token se codes banao, aur window sirf tab rakho jab uske pehle aur aakhri token ka owner ek ho. Page codes sort aur unique karo. Items ke codes bhi aise hi banao, ek membership test se hits pehchano, aur owner ke bincount se har item ke hits jodo.

## Code likho

Input padho, `contamination` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N log N) for N tokens in all hai aur extra space O(N) hai.

Aam galti: Pages ko ek stream mein jod kar har window rakhna: tab ek khabar ka ant aur agli ki shuruaat aisa text lagta hai jo model padh chuka hai.

**Har window ek integer, ek sorted array, sab ke liye ek lookup.**
