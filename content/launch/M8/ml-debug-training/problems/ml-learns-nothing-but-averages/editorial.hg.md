## Samasya

**Mini-batch loop ko aisa theek karo ki har ride apne hi jawab se seekhe, us kram mein jo har epoch maangta hai.**

```text
Input            Output
2                1.00000000
2 1 1 2 1 0.25   0.00000000
1.00 2.00        1.00000000
-1.00 -2.00      1.00000000
0.00             0.00000000
0.00             1.00000000
1 0
2 1 1 2 1 0.25
1.00 2.00
-1.00 -2.00
0.00
0.00
0 1
```

Dono rides ek hi batch mein hain, isliye mix karne se kuch nahi badalna chahiye: W 1 hota hai aur loss 1. Mila hua program ulti taraf jaata hai, W = -1 par.

## Samasya samjho

- Kram mein di hui rides ke number hain, un rides ke nahi jo pichhla epoch chhod gaya.
- Chhote aakhri batch ko uski apni rides ki ginti se divide karte hain.
- Likha hua loss rides ko pehle wale kram mein leta hai, isliye wo hamesha sach tha.

> **Note:** Loss sach mein girta hai, isliye ye galti lambi chalti hai. Jise random jawab milein, wo model bhi bias to seekh hi leta hai.

## Hal tak pahuncho

### Example 1: teen rides, kram 2, 0, 1

Features x2, x0, x1 ke kram mein aate hain. Mila hua loop unhe y0, y1, y2 se jodta hai, to ek bhi ride ko apna jawab nahi milta. Sahi loop unhe y2, y0, y1 se jodta hai.

**Kyun ye example?** Teen rides ko gol ghumane par saaf dikhta hai ki har jodi tooti hui hai.

### Brute force

Kram ke hisaab se ek ek ride par seedhe loops se chalo. Sahi hai, par hazaaron rides par Python mein dheema.

### Optimal

Dono arrays ko ek hi kram se index karo, `X[order]` aur `Y[order]`, aur dono ko ek hi jagah kaato. Mix kiye hue arrays ko wapas `X` aur `Y` mein mat likho, warna agla kram mix hui rides par chalega.

## Code likho

Input padho, `train` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(epochs · n · d · k) hai aur extra space O(n · (d + k)) hai.

Aam galti: Jawabon ko ulte (inverse) kram se hilana. Jab kram sirf do rides badalta hai tab ye pass ho jaata hai.

**Features aur jawab saath chalte hain, ya bilkul nahi.**
