## Samasya

**Galti wale purane nishaanon se naye cans ke nishaan batao, jab rule seedha nahi hai aur din saare pairs ke liye bahut bada hai.**

```text
Input           Output
1 60            1 1 1 1 1 0 1 0 1 1
5 1 40 10
993 832 255 0
548 463 695 1
342 660 386 1
697 7 113 0
32 675 943 0
299 449 793 1
648 764 29 0
167 12 60 1
788 736 792 1
549 945 931 0
932 911 977 0
484 970 777 0
989 495 518 0
10 434 539 0
474 512 848 0
808 306 531 1
685 327 528 1
863 408 894 0
905 469 484 1
540 322 307 1
443 202 352 1
252 779 549 1
885 178 298 0
737 669 156 1
77 506 753 0
578 593 437 1
381 639 687 0
686 973 400 0
639 317 401 1
974 329 457 0
592 478 124 1
391 947 807 0
390 561 824 1
33 324 927 0
451 599 728 1
552 348 909 1
485 503 838 1
770 185 804 0
882 938 724 1
530 727 830 1
769 477 134
821 538 417
488 54 458
405 551 45
295 77 194
145 65 845
200 760 440
224 807 839
230 669 481
544 168 382
```

10 naye cans ke liye bar 60 hai, isliye 6 sahi nishaan kaafi hain; chhape hue nishaan wahan tak pahunchte hain.

## Samasya samjho

- Purane nishaanon mein lagbhag 15 percent galtiyan hain, naye sach se jaanche jaate hain.
- Sirf can ki readings maayne rakhti hain, aur paas ki readings ka nishaan lagbhag hamesha ek hota hai.
- Score poori file par nikalta hai, har case par alag nahi.

> **Note:** Sabse paas ke ek can ki nakal uski galti bhi utaar leti hai, isliye wo 85 percent se zyada upar nahi ja sakti. Kai paas ke cans ka vote galtiyon ko dho deta hai.

## Hal tak pahuncho

### Example 1: ek meter aur do dibbe

Aath purane cans ki readings 1, 2, 3, 4, 50, 300, 600, 900 hain aur nishaan 1, 1, 0, 1, 0, 0, 0, 1. Chaar-chaar cans ke do dibbe: pehla 3 ke muqable 1 se nishaan 1 kehta hai, doosra 3 ke muqable 1 se nishaan 0. Reading 40 wale naye can ke neeche chaar purane can hain, isliye wo doosre dibbe mein girta hai aur use 0 milta hai. Reading 500 par kaatne se uske dibbe mein dono taraf 3 vote hote.

**Kyun ye example?** Isse dikhta hai ki kaat scale ke nahi, cans ke hisaab se honi chahiye.

### Brute force

Har naye can ke liye saare purane cans naapo aur 25 sabse paas walon se vote karao. Ye sahi hai, par poore din mein 1.3 billion pairs hain.

### Optimal

Har reading ko purane cans ke beech uske rank se badlo, taaki scale ke bheed wale hisse phail jaayein. Har meter ke ranks ko 24 hisson mein kaato aur can ke dibbe mein +1 ya -1 jodo. Phir votes paas ke dibbon mein phailao, purane can kam hon to zyada door tak. Dibbe ka sign hi uske har naye can ka nishaan hai. Saare steps array operations hain, isliye poora din ek second ke chhote hisse mein ho jaata hai. Random waves ke saath ridge fit bhi bar tak pahunchta hai.

## Code likho

Input padho, `mark_cans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) log n + b^3) hai aur extra space O(n + m + b^3) hai.

Aam galti: Barabar chaudai ke dibbe lena. Jab zyadatar readings chhoti hon, to kuch dibbon mein lagbhag saare can aa jaate hain aur dono nishaan mil jaate hain.

**Jab pairs bahut zyada hon, to rows ko dibbon mein milne do.**
