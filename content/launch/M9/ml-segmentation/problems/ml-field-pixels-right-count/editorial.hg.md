## Samasya

**Guess kiye label map ko sahi map ke saamne accuracy, IoU aur Dice se jaancho, baadal wale pixels chhod kar.**

```text
Input       Output
1           0.800000 0.555556 0.600000
2 3 4 255   1.000000 0.666667 0.000000 -1.000000
0 1 1       1.000000 0.800000 0.000000 -1.000000
0 1 255
0 1 2
0 1 1
```

Chhe mein se ek pixel baadal ke neeche hai aur baaki paanch mein se ek galat hai, isliye accuracy 4/5 hai. Means mein class 0, 1 aur 2 hain, kyunki class 3 kahin nahi hai.

## Samasya samjho

- Pixel gina jaayega ya nahi, ye sirf sahi label tay karta hai.
- Absent class `-1` dikhati hai aur means ko nahi chhooti.
- Jo class guess hui par sach mein kabhi nahi thi, uska score 0 hai aur wo gini jaati hai.

> **Note:** Ek class ke liye Dice kabhi IoU se chhota nahi hota: Dice = 2 IoU / (1 + IoU). Ek class ke do maps ko dono ek hi kram dete hain, par classes par liye means alag raay de sakte hain.

## Hal tak pahuncho

### Example 1: ek patti jisme ek talaab hai

Das gine hue pixels, unmein ek talaab; guess har jagah mitti kehta hai. Accuracy 0.9 hai. Mitti ke 9 pixels common, union 10: IoU 0.9. Talaab ka common 0: IoU 0. Mean IoU 0.45 hai.

**Kyun ye example?** Ye aisa map dikhata hai jo poori ek class chhod deta hai aur phir bhi accuracy oonchi rehti hai.

### Brute force

Har class ke liye saare pixels par chalo aur har ek ko jaancho. 20 classes aur 180,000 pixels par ye 3.6 million jaanch hain, plain Python mein dheema.

### Optimal

Sirf wo pixels rakho jinka sahi label `ignore` nahi hai. Sahi map mein har label gino, guess mein har label gino, aur jahan dono ek jaise hain wahan har label gino. Union pehli ginti plus doosri minus teesri hai. Jahan union zero se upar hai wahan bhaag do, aur mean sirf unhi classes par lo.

## Code likho

Input padho, `map_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(H * W + K) hai aur extra space O(H * W) hai.

Aam galti: Sahi map saaf karna aur guess ko bhool jaana. Tab baadal ke neeche ke guess union ko bada kar dete hain.

**Dono maps ko ek hi table se saaf karo, phir har class ki teen ginti kaafi hain.**
