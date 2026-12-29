## Samasya

**Sabse sasti wo service chuno jiski har jagah har field ke liye allowed ho, aur batao ki baaki kyun nahi.**

```text
Input
2
{"fields": ["name", "hb"], "services": [{"name": "Chirag SMS", "price": 9, "stores": ["US"], "backups": ["US"], "support": ["IN"]}, {"name": "Doot", "price": 14, "stores": ["IN"], "backups": [], "support": ["IN"]}, {"name": "Pawan", "price": 20, "stores": ["IN"], "backups": ["IN"], "support": []}], "kinds": {"name": "person", "hb": "health", "centre": "open"}, "allowed": {"person": ["IN", "SG"], "health": ["IN"], "open": ["*"]}, "home": "IN"}
{"fields": ["centre"], "services": [{"name": "Chirag SMS", "price": 9, "stores": ["US"], "backups": ["US"], "support": ["IN"]}, {"name": "Doot", "price": 14, "stores": ["IN"], "backups": [], "support": ["IN"]}], "kinds": {"name": "person", "hb": "health", "centre": "open"}, "allowed": {"person": ["IN", "SG"], "health": ["IN"], "open": ["*"]}, "home": "IN"}

Output
{"service": "Doot", "why_not": {"Chirag SMS": ["US"]}}
{"service": "Chirag SMS", "why_not": {}}
```

Chirag SMS sabse sasti hai, par na naam aur na health ki value uske US ke servers par reh sakti hai. Doot aur Pawan theek hain, aur Doot 14 ki hai. Private fields na hon to Chirag SMS jeetti hai.

## Samasya samjho

- Teeno lists gini jaati hain: servers, backups, support.
- Khaali list aur gaayab list alag alag baat kehti hain.
- Jis field ki kism nahi hai wo sirf ghar mein reh sakta hai.

> **Note:** `why_not` ki list utni hi kaam ki hai jitna chunaav. Use lekar lab sasti service ke paas ja sakti hai aur India mein backup maang sakti hai.

## Hal tak pahuncho

### Example 1: ek reminder jismein naam aur slot hai

`name` IN aur SG mein reh sakta hai, `slot` kahin bhi. Ek service ke servers IN mein aur backups US mein hain, yaani data IN aur US tak jaata hai. `name` US ko mana karta hai, isliye service `["US"]` ke saath bahar hai, jabki `slot` ko koi dikkat nahi.

**Kyun ye example?** Ye dikhata hai ki ek sakht field poore message ka faisla karta hai.

### Brute force

Saari jagahon aur saare fields ki table banao aur har service ke liye use padho. Kharcha jagah guna fields hai aur jawab wahi aata hai.

### Optimal

Pehle har field ko uski deshon ki list mein badlo. Phir har service ki teeno lists jodo, wo jagahein rakho jinhe koi field mana karta hai, aur aisi koi na ho to price milao. Sakht `<` barabar price mein pehli ko rakhta hai.

## Code likho

Input padho, `pick_service` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s · p · f) per case hai aur extra space O(p) hai.

Aam galti: Gaayab list ko khaali list samajhna. Tab jo service apne backups par chup rahi wahi sabse safe lagegi.

**Data wahan hai jahan uski saari copies hain, aur chup rehna haan nahi hai.**
