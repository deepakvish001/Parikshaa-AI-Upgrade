## Samasya

**Har order size ke liye chuno ki layers kitne sheds mein bantein aur cuts kahan hon, taaki order sabse pehle pura ho.**

```text
Input     Output
1         1 15
4 8 3 3   1 60
4 2 6 3   3 220
2 2 2 2
1 3 1 0
1 4 20
```

Ek, do aur teen sheds ki sabse achhi beats 15, 12 aur 10 hain; 4 parcels par teeno 60 seconds par milti hain, isliye wahan sabse kam sheds jeette hain.

## Samasya samjho

- Cut apna belt time dono taraf ke sheds se leta hai.
- Memory limit aisa cut karwa sakti hai jo times nahi chahte.
- Order se order sirf parcels ki ginti badalti hai.

> **Note:** Zaroori nahi ki har naye shed se beat gire. Cut apne dono padosiyon par bojh daalta hai, isliye mehngi belts ke saath ek aur shed beat ko lamba kar sakta hai.

## Hal tak pahuncho

### Example 1: times 6, 1, 6, dono cuts par belt 2

Ek shed ki beat 13 hai. Do sheds: 6 + 2 = 8 aur 2 + 1 + 6 = 9, yaani 9. Teen sheds: 8, 5, 8, yaani 8. 2 parcels ke liye times 26, 27 aur 32 hain. 10 parcels ke liye 130, 99 aur 96.

**Kyun ye example?** Beats dheere girti hain, aur sheds ki har ginti ka apna order size ka daayra hai.

### Brute force

Cuts ka har set aazmao. 1,000 layers par sets atoms se bhi zyada hain, aur 25 layers bhi bahut dheemi hain.

### Optimal

Sheds ki ginti tay ho to order size se sabse achhi kataai nahi badalti. Isliye `beat[k]` ek baar nikaalo. Pehli layers ki k − 1 sheds mein sabse achhi beat lo, ek aakhri shed jodo, aur dono mein se badi rakho; aakhri shed ki har shuruaat aazmao. Saare loads ki table se har `k` NumPy ka ek step hai. Phir har order ke liye (m + k − 1) · beat[k] compare karo.

## Code likho

Input padho, `sheds_for_orders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(most * L^2 + q * most) hai aur extra space O(L^2) hai.

Aam galti: Har order ke liye sabse chhoti beat wali kataai lena. Chhota order lambi line ki keemat kabhi wasool nahi karta.

**Pehle sheds ki har ginti ki sabse achhi beat, phir lambi line ki keemat.**
