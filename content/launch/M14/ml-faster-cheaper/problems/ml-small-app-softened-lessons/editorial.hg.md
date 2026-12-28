## Samasya

**Nikaalo ki chhota model sach se aur bade model se kitna door hai, aur uske har score ko kis taraf jaana chahiye.**

```text
Input       Output
2           0.346574
1 2 2 0.5   -0.250000 0.250000
0 0         0.924234
0 0         0.462117 -0.462117
0
1 2 2 0.5
2 0
0 2
-1
```

Case 1 mein dono models aadha aadha kehte hain. Sirf sahi kind sikhati hai: 0.5 · log 2 = 0.346574.

## Samasya samjho

- `Z` chhote model ka hai; slopes sirf uske liye maange hain.
- `-1` photo ka pehla hissa hataata hai, photo ko mean se nahi.
- `T` sirf doosre hisse mein lagta hai.

> **Note:** T squared ka factor softness badhne par soft hisse ke slopes ko feeka padne se rokta hai.

## Hal tak pahuncho

### Example 1: ek photo, softness 2

Chhote scores (2, 0), bade scores (0, 0), sahi kind pata nahi, a = 1. Chhote model ke soft chances 0.731 aur 0.269 hain, bade ke 0.5 aur 0.5. Pehle score ka slope 2 · (0.731 - 0.5) = 0.462 hai aur doosre ka -0.462. Yaani pehle score ko girna chahiye.

**Kyun ye example?** Dono slopes ka sum 0 hai, jaisa softmax ke saath hamesha hota hai: apne code ke liye ek jaldi wali jaanch.

### Brute force

Har score ko thoda hilao aur loss dobara nikaalo. Ye `n · c` extra runs hain, aur hazaaron wale scores par bahut kam digits bachte hain.

### Optimal

Har row ka sabse bada score ghatao, phir softmax ka log score minus sum ka log hai. Koi exp overflow nahi karta aur 0 ka log nahi lena padta. Hard hisse ka slope chances minus one-hot hai. Soft hissa wahi hai par `z / T` ke saath, jo ek factor 1 / T deta hai, isliye T bachta hai. Mask bina sahi kind wali rows ko hard hisse se bahar rakhta hai.

## Code likho

Input padho, `lesson` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n c) hai aur extra space O(n c) hai.

Aam galti: `y` mein `-1` ke saath `log_s[range(n), y]` likhna. Python ant se ginta hai, isliye kuch crash nahi hota aur aakhri kind sikha di jaati hai.

**Logs mein raho, aur chain rule ko ek T wapas lene do.**
