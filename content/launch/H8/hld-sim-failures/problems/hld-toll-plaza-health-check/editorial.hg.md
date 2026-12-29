## Samasya

**Servers aur health check ke teeno number aise chuno ki server marne par kam requests khoyein, theek servers kaam me rahein, aur load aur daam tik jaayein.**

```text
Input
2
{"rate": 1800, "server_rps": 1000, "lanes": 40, "misses": [[1, 50], [2, 10]], "lost_limit": 6000, "alarms_a_day": 5, "server_price": 500, "check_price": 2, "budget": 2150}
{"rate": 1800, "server_rps": 1000, "lanes": 40, "misses": [[1, 50], [2, 10]], "lost_limit": 3000, "alarms_a_day": 5, "server_price": 500, "check_price": 2, "budget": 2150}

Output
{"servers": 4, "interval_s": 3, "timeout_s": 2, "threshold": 3}
lost:ok alarms:ok load:ok cost:ok
null
no design
```

Chaar servers, har 3 seconds me check, timeout 2 aur 3 misses. Mare server ka pata 11 seconds me chalta hai aur 4950 requests khoti hain, din me 4.6 jhoothe alarms ke saath.

## Samasya samjho

- Har extra miss jhoothe alarms ko kai guna ghatata hai, par pata chalne ke samay me ek poora interval jodta hai.
- Saari lanes saare servers ko check karti hain, isliye checks dono ke saath badhte hain.
- Zyada servers matlab har ek ka hissa chhota, isliye ek server marne par kam requests khoti hain.

> **Note:** Load ek server mara hua maan kar gina jaata hai. Tabhi baaki servers ko jagah chahiye hoti hai.

## Hal tak pahuncho

### Example 1: jaldi pata karne ke do raaste

Ek server 10 me se 1 check miss karta hai. Har 6 seconds me check aur 2 misses: 12 seconds aur timeout lagta hai, aur 100 me se 1 baar jhootha. Har 2 seconds me check aur 6 misses: samay wahi, aur das lakh me se sirf 1 baar jhootha.

**Kyun ye example?** Doosre raaste me teen guna checks hain, phir bhi jhoothe alarms bahut kam. Uske khilaaf sirf checks ka kaam hai.

### Brute force

Saari 2400 settings, har ek ke saath 200 tak servers: ek case me 480000 designs.

### Optimal

Servers pehle mat chuno. Settings me se guzro, aur timeouts sirf wo lo jo list me hain: zyada se zyada 6 guna 30 guna 8. Har setting me load aur khoyi requests dono ek ek bhaag se servers ki sabse kam ginti dete hain. Jo badi ho wo lo. Usse zyada sirf alarms aur daam badhayega. Alarms dekho, aur sabse sasta design rakho.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rows · intervals · thresholds) per case hai aur extra space O(1) hai.

Aam galti: Load dekh kar servers tay karna aur checks baad me set karna. Kabhi chaar servers ke liye koi check itna tez hota hi nahi ki jhoothe alarms bhi kam rahein, par chhe servers me ek mare hue ka hissa kaafi chhota ho jaata hai.

**Interval, threshold aur servers teeno se requests bachti hain, bas har ek ki keemat alag hai, isliye unhe saath me tolo.**
