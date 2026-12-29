## Samasya

**Har reply limit ke baare mein jo kehti hai use padho aur seconds ka ek number banao.**

```text
Input
1
{"replies": [{"status": 200, "headers": {"RateLimit-Remaining": "12", "RateLimit-Reset": "1060", "Server-Time": "1015"}, "got_at": 1015}, {"status": 429, "headers": {"Retry-After": "20"}, "got_at": 1030}, {"status": 429, "headers": {}, "got_at": 1055}]}

Output
[0, 20, 60]
```

12 calls bachi hain to pause nahi, `Retry-After` ka 20 maana jaata hai, aur khaali 429 par 60 second lagte hain.

## Samasya samjho

- Pause **achhi** reply ke baad bhi chahiye ho sakta hai: aakhri allowed call bhi 200 hoti hai.
- Jis 429 mein reset hai par `Retry-After` nahi, wo rule 2 mein aata hai.
- `got_at` tabhi kaam aata hai jab service apna time na bataye.

> **Note:** Kai services reset ko time nahi, balki abhi se kitne second, aise bhejti hain. Code likhne se pehle ek asli reply padho.

## Hal tak pahuncho

### Example 1: 40 second peeche chalta laptop

Reply kehti hai remaining 0, reset 9000, server time 8988, aur hamari ghadi 8948 dikhati hai. Service ki ghadi se 12 second baaki hain. Hamari ghadi 52 kehti.

**Kyun ye example?** Dono number theek lagte hain, isliye galti tab tak nahi dikhti jab tak roll call chaar guna time na le.

### Brute force

Har sawaal ke liye headers phir se dhoondo. Replies chhoti hain, isliye mushkil speed ki nahi, dhyaan ki hai: har baar naam ek hi tareeke se milane padte hain.

### Optimal

Naam ek baar chhote karo aur ek helper rakho jo number ya `None` de. Phir rules kram se likho, har ek ka apna return. Wait yaani reset minus server time, 0 se neeche kabhi nahi.

## Code likho

Input padho, `pause_after` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h) per reply hai aur extra space O(h) hai.

Aam galti: `if not headers["ratelimit-remaining"]` likhna. Value text `"0"` hai, jo true maana jaata hai, isliye script phir call karti hai aur block ho jaati hai.

**Service pehle hi bata chuki hai ki kab wapas aana hai; use padho, aur service ki ghadi se padho.**
