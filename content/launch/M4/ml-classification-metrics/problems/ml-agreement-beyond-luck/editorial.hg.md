## Samasya

**Counts ki table se sehmati nikalo aur wo do naap bhi jo usmein se kismat hata dete hain.**

```text
Input   Output
1       0.666667 0.500000 0.507093
3
4 1 1
2 3 1
1 0 5
```

Dono 18 mein se 12 photos par sehmat hain, 0.666667. Sirf kismat 1/3 deti hai, isliye bachi jagah ka aadha bhara hai: kappa 0.5 hai.

## Samasya samjho

- Rows doctor ki hain aur columns app ke.
- Kismat dono taraf ki aadaton se banti hai, K mein ek se nahi.
- Denominator 0 ho to wo naap `0` hai.

> **Note:** Counts poore numbers hain, par matlab sirf shares ka hai. Har count double kar do to bhi teeno jawab wahi rehte hain.

## Hal tak pahuncho

### Example 1: aadat wala app

Wo table lo jiski rows 8, 0 aur 1, 1 hain. 10 mein se 9 par sehmati hai. Row totals 8 aur 2 hain, column totals 9 aur 1. Kismat (72 + 2) / 100 = 0.74 hai. Kappa 0.16 / 0.26 = 0.615 hai. Mcc ka denominator 0.32 · 0.18 ka root hai, yaani 0.24, isliye mcc 0.667 hai.

**Kyun ye example?** 0.9 ki sehmati badhiya lagti hai, par usmein se 0.74 to kismat hi de deti hai.

### Brute force

Cells ko ek ek karke aise numbers se jodo jo kabhi overflow nahi hote. Ye sahi hai, par kai badi tables aayen to plain Python mein dheema hai.

### Optimal

Rows ke, columns ke aur diagonal ke sum lo. Har sum ko turant total se divide karo. Tab kismat dono share vectors ka ek dot product hai, aur dono phailaav 1 minus har vector ka khud se dot product. Divide karne se pehle zero denominator dekh lo.

## Code likho

Input padho, `beyond_luck` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(K^2) hai aur extra space O(K) hai.

Aam galti: Total ka square 64-bit poore number mein lena. 250 naam aur million ke paas counts hon to total lagbhag 60 billion hota hai aur uska square fit nahi hota; NumPy bina kisi error ke galat number deta hai.

**Pehle counts ko shares mein badlo, phir poochho ki kismat kitna kar deti.**
