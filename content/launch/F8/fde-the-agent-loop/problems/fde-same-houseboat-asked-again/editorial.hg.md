## Samasya

**Agent ki har call ko teen mein se ek verdict do, is hisaab se ki wahi call pehle kitni baar maangi gayi.**

```text
Input
1
{"calls": [{"tool": "search_boats", "args": {"place": "Alappuzha", "nights": 1}}, {"tool": "search_boats", "args": {"place": "Alappuzha", "nights": 1}}, {"tool": "search_boats", "args": {"place": "Alappuzha", "nights": 1}}, {"tool": "search_boats", "args": {"place": "Alappuzha", "nights": 1}}, {"tool": "weather", "args": {}}], "changing": ["hold_boat"], "limit": 2}

Output
["run", "run", "warn", "stop"]
```

Search pehle 0, 1, 2 aur 3 baar maangi gayi thi, aur `limit` 2 hai. Isse `run`, `run`, `warn` aur `stop` bante hain.

## Samasya samjho

- Ginti poori chat ki hai, sirf pichhli call ki nahi.
- Model args ki fields jis kram mein chahe likhta hai.
- Hold chalne ke baad boats ke sawaal ka answer naya ho sakta hai.

> **Note:** Warning kaam ki cheez hai. "Ye tum poochh chuke ho, answer upar hai" sunkar zyadatar model raasta badal lete hain, aur kuch hi ko rokna padta hai.

## Hal tak pahuncho

### Example 1: boat aur uski price ke beech ghoomta agent

`limit` 1 hai. `price` chalti hai, `hold_boat` chalti hai aur price ko 0 par le jaati hai, `price` phir chalti hai, aur teesri `price` ko warning milti hai.

**Kyun ye example?** Ye dikhata hai ki wahi sawaal ek baar aur sahi ho sakta hai, par hamesha nahi.

### Brute force

Har call ke liye peeche jao aur use pehle ki saari calls se milao. 80 calls ke liye ye kaafi tez hai, par har baar poore args dekhne padte hain.

### Optimal

`json.dumps(..., sort_keys=True)` se call ko ek text banao, jo har gehrai par fields sort karta hai aur `1`, `"1"` aur `true` ko alag rakhta hai. In texts ko do dicts mein gino, ek changing tools ke liye aur ek baaki ke liye. Changing call chale to doosra dict khaali karo.

## Code likho

Input padho, `watch_calls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total size of the calls) hai aur extra space O(number of different calls) hai.

Aam galti: Args ko Python dict ki tarah milaana. Fields ka kram tab dikkat nahi deta, par `{"ac": True}` aur `{"ac": 1}` barabar ho jaate hain, aur dict key nahi ban sakta.

**Badlaav ke baad wahi sawaal theek ho sakta hai; wahi badlaav dobara karne ke liye wajah chahiye.**
