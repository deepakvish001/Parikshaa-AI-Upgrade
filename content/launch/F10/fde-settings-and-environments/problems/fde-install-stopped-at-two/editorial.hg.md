## Samasya

**Program koi kaam kare usse pehle har zaroori setting ki list do jo bhari nahi hai.**

```text
Input
1
{"needed": [{"name": "lab_host"}, {"name": "db_host"}, {"name": "sms_sender", "when": "sms_on"}, {"name": "backup_folder"}], "settings": {"db_host": "10.7.0.4", "sms_on": false, "lab_host": ""}}

Output
["lab_host", "backup_folder"]
```

`lab_host` khaali hai aur `backup_folder` hai hi nahi; `sms_sender` band switch par tiki hai, isliye nahi gini jaati.

## Samasya samjho

- Missing ka matlab: naam nahi hai, `null` hai, ya text mein sirf spaces hain.
- Switch tabhi on hai jab value theek `true` ho.
- Naam `needed` ke order mein aate hain, isliye list install guide jaisi padhi jaati hai.

> **Note:** Asli program phir ye list print karke error ke saath band ho jaata hai, taaki start karne wala use dekhe bina na reh jaaye.

## Hal tak pahuncho

### Example 1: clinic ka card printer

Chahiye `printer_name`, `card_width`, aur `logo_on` switch ke saath `logo_file`. Settings mein naam teen spaces hai, width 0 hai aur `logo_on` true hai. Naam blank hai, isliye likha gaya. Width 0 bhari hui hai. Logo chahiye par nahi hai, isliye wo bhi likha gaya.

**Kyun ye example?** Blank, zero aur on switch: yahi teen cases aapas mein uljhte hain.

### Brute force

Do round mein karo. Bhare hue naam aur on switches jodo, phir zaroori naamon ko filter karo. Pehle tareeke ki achhi jaanch hai aur utna hi fast.

### Optimal

`needed` par ek baar chalo. Jiska switch `true` nahi, wo entry chhodo. Value `get` se padho, `None` aur blank text ke liye dekho, aur naam list mein daalo.

## Code likho

Input padho, `missing_settings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per install, n the entries of needed hai aur extra space O(n) hai.

Aam galti: Pehli kami par hi error dekar ruk jaana. Phir Mr. Murugesan ko har khaali line ke liye ek baar aana padta hai.

**Shaam chhe baje mili kami ek minute leti hai; wahi kami raat do baje poora chakkar lagwati hai.**
