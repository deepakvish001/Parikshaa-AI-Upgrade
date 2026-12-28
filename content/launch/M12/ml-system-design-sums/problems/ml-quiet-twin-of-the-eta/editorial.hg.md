## Samasya

**Chhupe hue model ka log padho aur pehli kharabi ka naam batao, ya kaho ki wo taiyaar hai.**

```text
Input                       Output
1                           ZONE 0.166667 150 60.000000 46.000000 1 55.000000
6 300 20 250 30 2
0 0 0 1 1 1
600 900 1200 600 500 2400
660 840 1300 640 540 1500
610 880 1190 700 590 -1
100 120 150 110 130 -1
```

Naya model kul milakar 14 seconds se jeetta hai, par zone 1 mein 55 se haarta hai, jo chhoot ke 30 se zyada hai.

## Samasya samjho

- Late jawab error ke liye lost hai, phir bhi uska time tail mein gina jaata hai.
- Dono errors wahi rides lete hain, usable wali.
- Checks ka kram hai: jo model jawab kho deta hai use error par nahi parkha jaata.

> **Note:** Average ek kharab zone chhupa sakta hai, aur gayab jawab ek kharab ride. Isliye list mein ek nahi, paanch lines hain.

## Hal tak pahuncho

### Example 1: baarish ki ek shaam

Chaar rides: purana 10, 10, 10 aur 200 seconds se chooka, naya 12, 12, 12 se aur ek jawab gayab. Chaaron par purana 57.5 hai, to 12 wala naya bahut achha lagta hai. Teen saajhi rides par purana 10 hai, aur naya kharab hai.

**Kyun ye example?** Naye model ne sabse mushkil ride chhod di aur usi ke liye uski taareef ho jaati.

### Brute force

Har zone ke liye log phir se padho. 30,000 rides aur 200 zones par ye plain Python ke 6 million steps hain, dheema par sahi.

### Optimal

Ek mask aaye hue jawabon ka banao aur ek usable ka. Tail pehle se aata hai, errors doosre se. Phir `np.bincount` har zone mein dono errors ka farq jodta hai, aur doosri ginti size deti hai. Bahut chhote zones ko minus infinity milta hai, isliye pehli sabse badi value hi sahi zone hai. Ant mein verdicts ko kram se dekho.

## Code likho

Input padho, `read_shadow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Tail nikalne se pehle late jawab hata dena. Tail unhi dheemon ke liye hai.

**Unhi rides par tulna karo, phir slices ke andar dekho.**
