## Samasya

**Kam se kam kitne joints jodne par frame ki shape apni mirror image banegi, ye batao.**

```text
Input         Output
6             1
1 2 3 4 5 6
```

Top ke neeche 5 joints hain. Do mirror jodiyan pehle se hain, jinme 4 joints lage. Bache hue ek joint ko naya jodidaar chahiye.

## Samasya samjho

- Sirf shape matter karti hai, part numbers nahi.
- Joints jod sakte ho, hata nahi sakte.
- Top joint mirror line par hai, use jodidaar nahi chahiye.

> **Note:** Dono taraf barabar joints hone se shape mirrored nahi hoti.

## Hal tak pahuncho

### Example 1: ginti barabar, jagah galat

`1 2 3 4 -1 5` lo. Har hisse me 2 joints hain. Joint 4 left me bahar wala joint hai, par joint 5 right me andar wala. To sirf joints 2 aur 3 ki jodi banti hai. Yaani (6 - 1) - 2 * 1 = 3 joints jodne padenge.

**Kyun ye example?** Dono hisson me barabar joints hain phir bhi 3 naye chahiye.

### Brute force

Har joint ke liye top se mod likho, left aur right badlo, aur wo badle naam gino jo frame me nahi. Ye sahi hai, par lambe naam O(n · h) lete hain.

### Optimal

Taiyaar frame me har maujood joint ko apni mirror jagah par joint chahiye, aur kuch extra nahi jodna. To kharcha sirf un joints ka hai jinka jodidaar nahi. Dono hisson par ek saath chalo: ek me left to doosre me right. Koi jagah khali ho to ruk jao, warna ek jodi gino. Phir jawab (n - 1) - 2 * jodiyan hai. Dono walk har joint ko ek baar dekhti hain, to O(n).

## Code likho

Input padho, `jointsToAdd` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:joints-to-add-for-mirrored-she-run]]

Time complexity O(n) hai aur extra space O(h), h is the height hai.

Aam galti: dono hisson ke size ka farak nikaalna. Barabar size wale hisson ki shape phir bhi bahut kam milti ho sakti hai.

**Jo pehle se match hai wo gino, baaki jodna padega.**
