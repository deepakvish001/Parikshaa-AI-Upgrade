## Samasya

**Plan ko raat dar raat follow karo aur wo pehli subah dhoondho jab koi chalta version table ke saath kaam nahi kar sakta.**

```text
Input
2
{"columns": {"zone": true}, "versions": {"4.0": {"reads": ["zone"], "writes": ["zone"]}, "4.1": {"reads": ["zone"], "writes": ["zone", "fare_zone"]}}, "running": ["4.0"], "plan": [{"do": "add", "column": "fare_zone"}, {"do": "start", "version": "4.1"}, {"do": "stop", "version": "4.0"}, {"do": "fill", "column": "fare_zone", "from": "zone"}, {"do": "require", "column": "fare_zone"}]}
{"columns": {"zone": true}, "versions": {"4.0": {"reads": ["zone"], "writes": ["zone"]}, "4.1": {"reads": ["zone"], "writes": ["zone", "fare_zone"]}}, "running": ["4.0"], "plan": [{"do": "add", "column": "fare_zone"}, {"do": "start", "version": "4.1"}, {"do": "stop", "version": "4.0"}, {"do": "drop", "column": "zone"}]}

Output
null
{"column": "zone", "night": 4, "why": "gone"}
```

Case 1 mein fill `4.0` ke band hone ke baad aata hai, isliye column bhara rehta hai aur required ban sakta hai. Case 2 mein drop tab aata hai jab `4.1` column ko abhi padhta hai.

## Samasya samjho

- "Required" har likhne wale ki baat hai, "gaps" har padhne wale ki.
- `start` purane version ko kabhi band nahi karta; sirf `stop` karta hai.
- Fill tabhi tak tikta hai jab tak sab us column mein likhte hain.

> **Note:** Aisa plan wapas jaane ka raasta bhi hai: jab tak purana column drop nahi hua, purana version phir se chalu ho sakta hai.

## Hal tak pahuncho

### Example 1: jaldi mein kiya gaya rename

`price` required hai, `5.0` sirf `price` jaanta hai, `5.1` sirf `paise`. Night 1 `paise` jodti hai, night 2 use bharti hai. Agli subah tak `5.0` uske bina ticket bech chuka hai: gaps. Night 3 par `5.1` shuru hota hai, jo `price` nahi likhta: refused, gaps ki baari aane se pehle.

**Kyun ye example?** Ek step chhoota, "dono mein likho", aur do reason ek saath aa gaye.

### Brute force

Har raat har baat ke liye saare purane steps mein peechhe dekho. 40 steps par wahi chakkar 40 baar lagta hai.

### Optimal

`required`, `gaps` aur chalte versions rakho. Step karo, chalte versions jo gaps chhodte hain wo jodo, phir diye gaye kram mein poochho: kaam ka column hai hi nahi, required wala khaali ya bina likha, padha jaane wala gaps ke saath.

## Code likho

Input padho, `first_bad_night` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k · c · v) for k steps, c columns and v versions hai aur extra space O(c + v) hai.

Aam galti: Fill ko hamesha ki haalat maan lena. Wo sirf ek pal hai, aur purane likhne wale use usi din bigaad dete hain.

**Do steps ke beech purane aur naye, dono ko table ke saath jeena aana chahiye.**
