## Samasya

**Ek raat ka update hamare buyer record par rakho, bina kuch khoye aur bina kuch gadhe.**

```text
Input
1
{"ours": {"name": "Asha", "phone": "98200", "email": "asha@x.example", "city": "Pune"}, "update": {"phone": "", "email": null, "city": "Nashik"}}

Output
{"ask": ["phone"], "changed": ["city", "email"], "record": {"city": "Nashik", "name": "Asha", "phone": "98200"}}
```

Teen fields bheje gaye. Khaali phone `ask` mein jaata hai, null email hat jaata hai, aur city ko nayi value milti hai.

## Samasya samjho

- `update` mein key ka na hona sabse aam case hai, aur matlab hai "koi khabar nahi".
- `null` ek aadesh hai, galti nahi.
- Khaali text par shak hai, isliye agreement use ek insaan ko deta hai.

> **Note:** Ye table customer ke saath ke agreement mein likho. Kaunsa "kuch nahi" kya matlab rakhta hai, ye har system mein alag hota hai.

## Hal tak pahuncho

### Example 1: Ravi ka record

Hamare paas phone `98100` aur budget 500 hai. Update mein budget `0`, city `""` aur agent `null` hai. Budget 0 ho jaata hai aur ye badlaav hai. City aur agent hamare paas hain hi nahi, to na kuch poochna hai na hataana.

**Kyun ye example?** Ismein asli zero ke saath do tarah ka "kuch nahi" hai, un fields ka jo hamare paas the hi nahi.

### Brute force

Dono taraf ke har naam ke liye pehle aur baad ki value nikaalkar milao. Nateeja sahi hai, par jo fields nahi badle unhe bhi bekaar mein dekhna padta hai.

### Optimal

Hamare record ki copy banao aur sirf update par loop chalao. Pehle `is None` dekho, phir "text jo `strip()` ke baad khaali hai", aur baaki sab ko value maano. Badlaav tabhi likho jab purani value na ho ya alag ho.

## Code likho

Input padho, `apply_update` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(o + u) hai aur extra space O(o) hai.

Aam galti: `if not value` likhna. Ye `None`, `""`, `0`, `False` aur `[]` ko ek hi thaile mein daal deta hai, aur jiska budget 0 hai uska purana hi reh jaata hai.

**Kaam karne se pehle poocho ki ye kaunsa "kuch nahi" hai.**
