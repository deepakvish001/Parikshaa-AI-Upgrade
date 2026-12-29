## Samasya

**Slip par mahine ki exact kamai dikhao, ek hi baar round karke.**

```text
Input
1
{"rate": 6000, "extra": 25, "fund": 12, "advance": 200, "shifts": [{"minutes": 480, "night": 0}, {"minutes": 480, "night": 60}]}

Output
{"advance": 200, "fund": 117, "in_hand": 658, "pay": 975}
```

Rs 60 ghante par har minute poora ek rupaya hai, aur raat ka ghanta 15 jodta hai. Kisi shift ko round nahi karna padta, isliye pehle jodo ya pehle round karo, fark nahi padta.

## Samasya samjho

- Ek unit rupaye ko 60 se, 100 se aur 100 se divide karke banti hai, isliye `parts * rate` hamesha poora number hai.
- `pay` aur `fund` do alag numbers hain, aur dono exact kamai se round hote hain.
- `advance` pehle se poore rupayon mein hai.

> **Note:** Kuch jagah wage ke niyam sach mein har din round karte hain. Ye niyam poochhkar likhne ki cheez hai, program chupchaap khud na kare.

## Hal tak pahuncho

### Example 1: chhah bahut chhoti shifts

Rs 10 ghante par do minute 0.33 ke hain. Aisi chhah shifts 2.00 ki hain. Ek ek karke round karo to har ek 0 hai, aur slip 0 kehti hai.

**Kyun ye example?** Ye dikhata hai ki galtiyan ek doosre ko kaatti nahi: shifts ek jaisi hon to sab ek hi taraf jaati hain.

### Brute force

Har shift ke har hisse ke liye rupaye ke exact fractions lo aur ant mein round karo. Ye sahi hai aur poore numbers se dheema, jo ek mahine ke liye koi pareshani nahi.

### Optimal

Saari shifts ka `minutes * 100 + night * extra` jodo, ek baar `rate` se guna karo, aur number print karte waqt unit ke size se divide karo. Fund ke liye percent usi division mein jaata hai.

## Code likho

Input padho, `month_slip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) per worker hai aur extra space O(1) hai.

Aam galti: Har shift ko rupaye ki jagah paise tak round karna. Slip lagbhag hamesha sahi hoti hai, aur tees shifts wale mahine mein shikayat laut aati hai.

**Exact jodo, ek baar round karo, aur sirf wahi jo print hota hai.**
