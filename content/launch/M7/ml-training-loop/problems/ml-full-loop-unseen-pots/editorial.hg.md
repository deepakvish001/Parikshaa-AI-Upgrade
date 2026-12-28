## Samasya

**Jaane hue matkon par chhota network shuru se train karo aur naye matkon ke liye batao ki wo chatkenge ya nahi, kam se kam 84 percent sahi.**

```text
Input
1
31 12 6 5
1125.2 17.42 11.72 3.69 1.342 10.72 7.79 59.6 0.219 58.3 1
948.2 16.19 9.94 6.48 2.034 7.14 8.19 38.4 0.264 29.3 0
...
1132.8 17.33 11.50 3.67 1.416 10.85 7.76 58.4 0.209 58.7
...

Output
1 0 1 0 1
```

Yahan sirf pehle do training matke aur pehla naya matka dikhaya hai; poora input statement mein hai. 18 jaane hue matkon ka label line ke ant mein hai, 5 naye matkon ka nahi, aur output un 5 mein se har ek ke liye 0 ya 1 kehta hai.

## Samasya samjho

- Dason numbers ke size bahut alag hain; sabse pehle scaling hoti hai.
- Validation matke epoch chunte hain; un par kabhi train nahi hota.
- Kuch labels galat hain, isliye training matkon par 100 percent lakshya nahi hai.

> **Note:** Hamara program badi bhattiyon par lagbhag 90 percent ya zyada laata hai, seedhi line lagbhag 55, aur 15 sabse paas ke jaane hue matkon ka vote lagbhag 75. Das numbers ho to sabse paas ka matka bhi door hota hai, isliye sirf yaad rakhna kaafi nahi.

## Hal tak pahuncho

### Example 1: ek matke ki scaling

Training garmi 1000, 1050 aur 1100 ka mean 1050 aur spread 40.8 hai. 1100 wala matka 1.22 banta hai, 1000 wala naya matka -1.22. Weight 1 ho to `tanh` 0.84 aur -0.84 deta hai; bina scaling ke dono ke liye 1.

**Kyun ye example?** Jo do matke pehli layer ke baad same dikhte hain, unhe kabhi alag jawab nahi mil sakte.

### Brute force

Wahi loop plain Python mein, matka dar matka. 600 matkon par chalta hai, par poore batches ke arrays se bahut dheema hai.

### Optimal

Teeno sets ko training ke mean aur spread se scale karo (spread 0 ho to 1 lo). Random weights se shuru karo. Har epoch mein shuffle karo, aur har batch ke liye aage jao, $p - y$ ko layers se peeche le jao aur momentum ke saath step lo. Epoch ke baad validation loss naapo, best ho to weights copy karo, aur 50 epochs tak behtar na mile to ruk jao.

## Code likho

Input padho, `learn_and_tell` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(epochs * n * hidden) hai aur extra space O(n * hidden) hai.

Aam galti: Naye matkon ko unke apne mean se scale karna, ya bilkul na karna. Weights sirf training wali scale jaante hain.

**Formulas training ka aadha hissa hain; scaling, nazar rakhna aur best epoch bachana doosra aadha.**
