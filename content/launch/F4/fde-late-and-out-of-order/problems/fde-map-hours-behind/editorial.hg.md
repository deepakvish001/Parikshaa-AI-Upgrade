## Samasya

**Batao ki kitne minute baad queue pehli baar khaali hogi, ya ye ki kabhi nahi hogi.**

```text
Input
1
{"waiting": 900, "arriving": [40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40], "workers": 2, "each": 35, "start": 0}

Output
30
```

Do workers ek minute mein 70 nipatate hain aur 40 aate hain. Purane messages ke liye sirf 30 bachte hain, isliye 900 mein 30 minute lagte hain, 13 nahi.

## Samasya samjho

- Matlab bachi hui speed ka hai: `workers * each` minus us ghante mein jo aata hai.
- Din mein bachi hui speed zero se neeche ho sakti hai. Tab queue badhti hai, jabki sab kaam kar rahe hain.
- Aakhri minute aadha hi lag sakta hai, isliye aakhri ghante mein upar round karo.

> **Note:** Customer ko din ka time batao, messages ki ginti nahi. Aur raasta bhi do: "do worker aur hon to subah 9 baje tak sahi".

## Hal tak pahuncho

### Example 1: daawat ke baad hostel ki rasoi mein thaaliyan

100 thaaliyan padi hain, ek aadmi minute mein 10 dhota hai. Agle ek ghante har minute 8 aur aati hain: 2 bachti hain, 100 / 2 = 50, yaani 50 minute mein sab saaf. Har minute 9 aayein to ghante mein sirf 60 kam hoti hain, 40 bachti hain, aur agla ghanta faisla karta hai.

**Kyun ye example?** Isme dikhta hai ki aane mein chhota sa badlaav time ko lagbhag dugna kar deta hai.

### Brute force

Ghanta ghanta chalo, jo aaye jodo aur jo nipte ghatao. Jis ghante mein queue zero par girti hai wahi minute deta hai. Kuch dino ke liye achha jawab hai. Par minute mein ek hi message ki bachat ho to saalon chalna padta hai.

### Optimal

Saare din ek jaise hain, isliye ek din nikalo: uska kul badlaav aur uska sabse neeche ka point. Pehla din zero tak na pahunche aur badlaav negative na ho, to jawab kabhi nahi. Warna un poore dino ko ek saath chhodo jinme queue abhi lambi hai, aur aakhri ek din par chalo.

## Code likho

Input padho, `minutes_until_empty` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per case: two walks over 24 hours hai aur extra space O(1) hai.

Aam galti: Average speed se divide karna. Jis din shaant raat queue khaali kar deti wahan wo "kabhi nahi" kehta hai, aur "aaj shaam" tab jab shaam use aur lamba karti hai.

**Queue sirf bachi hui speed se chhoti hoti hai, aur wo ghante par depend karti hai.**
