## Samasya

**Page tabhi laao jab wo, aur us tak ke raaste ka har page, list mein ho.**

```text
Input
2
{"rules": [{"host": "rates.mandi.example", "path": "/daily"}], "url": "https://rates.mandi.example.free-page.example/daily", "pages": {}}
{"rules": [{"host": "rates.mandi.example", "path": "/daily"}, {"host": "*.mandi.example", "path": "/open"}], "url": "https://Rates.mandi.example/daily/dal", "pages": {"https://Rates.mandi.example/daily/dal": {"status": 302, "to": "/open/dal"}, "https://Rates.mandi.example/open/dal": {"status": 200}}}

Output
{"answer": {"blocked": "https://rates.mandi.example.free-page.example/daily", "ok": false}, "fetched": []}
{"answer": {"ok": true, "status": 200, "url": "https://Rates.mandi.example/open/dal"}, "fetched": ["https://Rates.mandi.example/daily/dal", "https://Rates.mandi.example/open/dal"]}
```

Nakli page sirf sahi naam se shuru hota hai aur fetch nahi hota. Case 2 mein dono addresses list mein hain, isliye raasta aakhri page tak jaata hai.

## Samasya samjho

- Host poora milaya jaata hai, ya ek dot se aage.
- Path decode karne ke baad milaya jaata hai, aur slash par.
- Page ka diya hua address bhi utna hi anjaan hai jitna koi aur.

> **Note:** Asli client mein library ke apne aap wale redirects bhi band karne hote hain, aur naam ke peeche ka network address bhi dekhna hota hai.

## Hal tak pahuncho

### Example 1: gate par guest list: "Sharma" se "Sharma and friends" andar nahi aate

Rule `*.mandi.example` par `/open`. `pune.mandi.example/open/oil` baithta hai: fetch. Wo `/openers` par bhejta hai: host wahi, par `/open` ke baad slash nahi. Ek fetch ke baad blocked.

**Kyun ye example?** Sahi host ke andar ka ek redirect bhi allowed hisse se bahar le ja sakta hai.

### Brute force

Address ko haath se scheme, host aur path mein kaato, aur host aur path ko hisson ki list ki tarah milao. Chalta hai, par raat mein likha parser khud ek risk hai.

### Optimal

Raw characters dekho, phir `urlsplit`. Scheme, port aur `@` jaancho. Host aur path ko ek form mein laao, phir rules aazmao. Ye sab ek helper mein rakho aur chhah fetch wale loop ke upar use bulao.

## Code likho

Input padho, `open_page` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k * r) per case hai aur extra space O(1) hai.

Aam galti: `url.startswith("https://rates.mandi.example")`. Asli host in letters ke baad bhi chal sakta hai.

**Text nahi, hisse milao, aur har darwaaze par dobara poochho.**
