## Samasya

**Lines se pata karo ki cells ko kaunsa character alag karta hai, aur unhe wahin kaato.**

```text
Input                                                                          Output
1                                                                              {"rows": [["Item", "Pack", "Rate"], ["Calf feed", "50 kg", "1250"], ["Cotton cake", "40 kg", "1900"]], "separator": "semicolon"}
{"text": "Item;Pack;Rate\nCalf feed;50 kg;1250\n\nCotton cake;40 kg;1900\n"}
```

Khaali line ke bina teen lines hain. Semicolon har ek ko 3 cells mein kaatta hai. Comma, tab aur bar har line ko poora chhod dete hain, yaani 1 cell, jo kaafi nahi.

## Samasya samjho

- Separator har line par apni barabar ginti se pehchaana jaata hai, isse nahi ki wo kitni baar aata hai.
- Ek bhi line alag ginti ke cells de to separator ko mana karne ke liye kaafi hai.
- Kuch na lautana bhi achha jawab hai: insaan mill se poochh leta hai.

> **Note:** Python ka `csv.Sniffer` bhi andaaza lagata hai, par uske niyam mill ko samjhana mushkil hai. Jo niyam ek vaakya mein kaha ja sake uska bachaav aasaan hai.

## Hal tak pahuncho

### Example 1: do lines aur do candidates

Lines hain `a, b|c|1` aur `d, e|f|2`. Comma 2 aur 2 cells deta hai, isliye fit hai. Bar 3 aur 3 deta hai, wo bhi fit hai. 3 zyada hai 2 se, aur bar jeet-ta hai.

**Kyun ye example?** Isse dikhta hai ki jo pehle fit ho wahi jawab nahi hota.

### Brute force

Har line par chaaron characters gino, jinki ginti barabar nahi unhe hatao, aur baaki ko sort karo. Ye wahi baat cells ki jagah ginti se kehta hai: cells hamesha ek zyada hote hain.

### Optimal

Jo lines khaali nahi hain wo lo. Chaaron ke liye unke kram mein, har line ke cells ki ginti ek set mein daalo. Set mein ek hi number ho aur wo ab tak ke best se bada ho, to ye naya best hai. Ant mein saari lines usse kaato.

## Code likho

Input padho, `read_rates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per list hai aur extra space O(n) hai.

Aam galti: Ye ginna ki file mein sabse zyada kaunsa character hai. `2,10,000` jaise Indian amounts ke saath comma lagbhag har list mein jeet jaata hai.

**Ye poocho ki kaunsa character barabar aata hai, ye nahi ki kaunsa zyada aata hai.**
