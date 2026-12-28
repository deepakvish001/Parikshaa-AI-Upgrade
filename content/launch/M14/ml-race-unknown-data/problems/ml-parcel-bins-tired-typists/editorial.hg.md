## Samasya

**Naye parcels ka sahi bin batao, jabki training ke ek tihaayi type kiye bins galat hain, wo bhi asamaan tareeke se.**

```text
Input         Output
1             0 2 1 2 1 0 2 0 1 0
5 0 30 10 2
818 503 2
1364 688 2
1189 96 1
1266 234 1
830 472 2
866 521 0
1360 622 0
1357 661 0
1269 140 1
1222 124 1
1353 610 0
1465 520 0
1276 83 1
866 602 0
809 436 0
1391 631 0
1245 216 0
1344 621 0
1398 648 0
1239 155 1
1422 612 0
900 528 0
1309 184 1
1276 213 2
1225 94 1
872 455 0
799 492 2
862 534 2
1324 693 1
829 484 0
1242 714
776 462
1205 155
838 580
1138 166
1400 635
802 377
1370 567
1335 159
1364 589
```

Teeno dher door door hain, isliye har naya parcel saaf ek dher mein girta hai, aur naam type kiye bins ke sabse achhe mel se aate hain.

## Samasya samjho

- Naap saaf hain; sirf type kiye bins gande hain.
- Ek file ke saare cases saath mein score hote hain, sahi bins ke saamne.
- Ticket ke pehle do numbers ka model ke liye koi matlab nahi.

> **Note:** Yahan type kiye bins par zyada score bura sanket hai. Jo model unse poori tarah sahmat hai, usne typists ki galtiyan seekh li hain.

## Hal tak pahuncho

### Example 1: chhoti dukaan ki shelf

Dher A mein 10 cheezein, 9 par A likha. Dher B mein 10, 8 par B. Dher C mein 10, 4 par C aur 6 par B. Majority se dher C ka naam B hota, aur B ke paas do dher aa jaate. Teen alag naam 9 + 8 + 4 = 21 labels se sahmat hain, kisi bhi doosre naam se zyada.

**Kyun ye example?** Isse dikhta hai ki dher ka sahi naam uska sabse aam label ho, ye zaroori nahi.

### Brute force

Har parcel ko poora ek dher mein daalo, average aur saanjha phailaav naapo, jab tak kuch hile dohrao, phir chhah ke chhah naam try karo. Jahan dher ek doosre par chadhte hain wahan ye thoda kam sateek hai.

### Optimal

Socho data bana kaise: parcel ek dher se aata hai, phir uska bin galtiyon ki table se hokar type hota hai. Type kiye bins se shuru karo aur do steps dohrao. Pehla, har parcel ke liye har dher ka chance, uski jagah aur type kiye bin se. Doosra, in chances se average, saanjha phailaav aur table. Table seekh leti hai ki ek bin zyadatar galat type hota hai, aur uske parcels border ko kheenchna band kar dete hain.

## Code likho

Input padho, `sort_parcels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r n d^2) hai aur extra space O(n d) hai.

Aam galti: Labels ko aur zyada smooth karna. Isse wo galtiyan theek hoti hain jo har jagah kam hain, wo bin nahi jahan galat label hi aam hai.

**Jab labels jhooth bolen, to groups features se dhoondo aur labels se sirf naam rakho.**
