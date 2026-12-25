## Samasya

**n - 1 + D - 1 contests me saabit karo ki best aur second best kaun hai.**

```text
Input   Output
3 0     proved
0 0 2
```

Do naye contests cracker 3 ko champion banate hain, jiske haraye hue 4, 5 aur 1 ya 2 me se ek hain. Do aur contests sabse achha haraya hua dhundte hain, kul 4.

## Samasya samjho

- Champion ko chhod har cracker ko ek baar haarna hai, to champion ke liye n - 1 naye contests chahiye.
- Second best sirf champion se haara hai, to wo champion ke seedhe haraye huon me hai.
- Purani jeet bhi seedhe haraye huon me ginti hai.

> **Note:** Judge tumhare khilaaf results tay kar sakta hai, to kismat se madad nahi milti.

## Hal tak pahuncho

### Example 1: ek mazboot record aur teen naye chehre

Heights 3, 0, 0, 0 lo. Do zero match karo: winner ko 1. Aakhri zero ko us 1 se khilao: winner ko 2. 2 ko 3 se khilao: winner ko zyada se zyada 4. Yahan D 4 hai kyunki 8 + 3 = 11. Champion ke zyada se zyada 4 haraye hue hain, to 3 aur contests me khatam.

**Kyun ye example?** Isse dikhta hai ki mazboot record wala aakhir tak intezaar karta hai.

### Brute force

Ek champion ko bari bari sabse khilao. Uske haraye hue baaki sab ban sakte hain, jisse kul lagbhag 2n contests lagte hain, n + D se bahut zyada.

### Optimal

Har unbeaten cracker ko height do, uski purani jeet ki ginti. h1 aur h2 ke contest ke baad bachne wale ke haraye hue max(h1, h2) + 1 se zyada nahi. Aakhri height chhoti rakhne ke liye hamesha do sabse chhoti heights jodo, jaise max plus 1 wala Huffman tree. Result D aata hai, jo Kraft inequality se sabse kam possible hai. Phir champion ke haraye huon ka playoff karo, unki ginti se ek kam contest.

## Code likho

Input padho, `topTwo` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:top-two-safecrackers-old-recor-run]]

Time complexity O((n + D) log n) hai aur extra space O(n) hai.

Aam galti: purani jeet ko ignore karke saadha knockout, ya playoff me purane haraye huon ko bhoolna.

**Jab pichhla hisaab barabar na ho, to sabse halke pehle jodo taaki kisi par zyada bojh na aaye.**
