## Samasya

**Wo error codes dhoondo jo naye version par sach mein zyada aane lage.**

```text
Input
1
{"servers": {"gw1": "09:20:00"}, "requests": [{"at": "09:16:00", "server": "gw1", "code": null}, {"at": "09:17:00", "server": "gw1", "code": "PRICE"}, {"at": "09:18:00", "server": "gw1", "code": null}, {"at": "09:19:00", "server": "gw1", "code": null}, {"at": "09:20:00", "server": "gw1", "code": "E42"}, {"at": "09:21:00", "server": "gw1", "code": null}, {"at": "09:21:10", "server": "gw1", "code": "E42"}, {"at": "09:21:20", "server": "gw1", "code": "PRICE"}, {"at": "09:21:30", "server": "gw1", "code": null}], "least": 2}

Output
{"after": 5, "before": 4, "worse": [{"after": 2, "before": 0, "code": "E42"}]}
```

Before mein 4 requests hain, after mein 5. E42 0 se 2 hua aur worse hai. PRICE 4 mein 1 tha aur phir 5 mein 1.

## Samasya samjho

- Request ki taraf uske server par nirbhar hai, sirf ghadi par nahi.
- Theek requests bhi hisse mein ginti hain.
- Naya code `least` tak pahunchte hi worse hai.

> **Note:** Kam requests mein hissa yun hi uchhalta hai. `least` thoda bachata hai; bade faisle ke liye zyada minute dekho.

## Hal tak pahuncho

### Example 1: do servers, ek release

Before: 50 requests, 2 mein E7. After: 200 requests, 8 mein E7 aur 9 mein E42. E7 ke liye 8 · 50 = 400, jo 2 · 2 · 200 = 800 se zyada nahi. E42 ke liye 9 · 50 = 450, jo 0 se zyada hai. Sirf E42 worse hai.

**Kyun ye example?** E7 ginti mein chaar guna hua, par hissa bilkul nahi badla.

### Brute force

Codes ki do lists banao, har code dono mein gino, aur fractions milao. Har code phir se saari requests se guzarta hai.

### Optimal

Ek baar chalo. Request ke server ka start dekho, taraf chuno, aur code wahan gino, `null` bhi, taaki jod se saari requests mil jaayein. After ke har code ke liye divide ki jagah cross multiply karo: koi rounding nahi, aur khaali taraf kisi code ko worse nahi bana sakti.

## Code likho

Input padho, `compare_release` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + c log c) per case hai aur extra space O(c) hai.

Aam galti: Saare servers ke liye ek hi release time lena. Release chalte waqt dono version ek hi minute mein chalte hain.

**Manager se kaho: "PRICE sirf traffic hai. E42 hamara hai, aur ye raha uska hissa."**
