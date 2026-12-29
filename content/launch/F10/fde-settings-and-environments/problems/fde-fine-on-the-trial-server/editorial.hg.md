## Samasya

**Do nested settings files compare karo aur sirf wahi batao jo kisi ko dekhna hai.**

```text
Input
1
{"trial": {"lab": {"host": "10.2.0.9", "wait_seconds": 30}, "wards": ["ICU", "OPD"]}, "live": {"lab": {"host": "10.2.0.4", "wait_seconds": 3}, "wards": ["ICU", "OPD"], "backup": true}, "may_differ": ["lab.host"], "must_differ": []}

Output
[{"at": "backup", "what": "only_live"}, {"at": "lab.wait_seconds", "what": "differs"}]
```

Host alag ho sakta hai, isliye sirf 30 aur 3 ka wait aur `backup` bachte hain, jo trial server par nahi hai.

## Samasya samjho

- Path ek setting ka naam hai; list ki entry use aur uske neeche ka sab cover karti hai.
- Jo ek taraf nahi hai wo hamesha bataya jaata hai, kyunki missing setting kabhi plan nahi hoti.
- `same` khatarnaak case pakadta hai: trial server jo asli patients se baat karta hai.

> **Note:** Report mein paths hain, values nahi, isliye use mail karne se koi account bahar nahi jaata.

## Hal tak pahuncho

### Example 1: do servers par kitchen ki screen

Trial mein `screen.on` 1 aur `menu.lang` "ta" hai; live mein `screen.on` true aur `menu.lang` "ta". `must_differ` mein `menu` hai. Flat paths wahi do hain. 1 aur true ka type alag hai, isliye `screen.on` differs hai. Language `menu` ke neeche same hai, isliye `same`.

**Kyun ye example?** Ek path alag hone ke liye bataya gaya aur ek barabar hone ke liye.

### Brute force

Dono files mein saath neeche utro aur yaad rakho kaunsi entries raaste mein mili. Ye sahi hai aur utna hi fast, par section ke saamne seedhi value aaye to har kadam par dhyaan chahiye.

### Optimal

Pehle dono files ko path aur value mein flat karo. Phir ye do seedhe dicts ka comparison hai: yahan missing, wahan missing, barabar, alag. Lists sirf aakhri do ke liye dekho.

## Code likho

Input padho, `compare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s * l) per hospital, s settings and l entries of the lists hai aur extra space O(s) hai.

Aam galti: `==` par bharosa karna. Python mein `1 == True` hai, aur 1 wali file ko agla program bilkul alag padh sakta hai.

**Servers ke har jode se do sawaal poocho: galti se kya alag hai, aur galti se kya same hai?**
