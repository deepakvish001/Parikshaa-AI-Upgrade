## Samasya

**Hot aur warm ke aise din dhoondo jo room me aayein, kaafi reads ka jawab hot se dein, ausat read tez rakhein aur mahine ka bill budget me rakhein.**

```text
Input
2
{"gb_day": 10, "keep_days": 100, "reads": [[0, 5000], [5, 300], [20, 20], [60, 1]], "hot_room": 300, "hot_percent": 80, "read_ms": [20, 100, 4000], "limit_ms": 100, "price": [200, 80, 20], "fee": [0, 1, 10], "warm_min": 10, "budget": 118000}
{"gb_day": 10, "keep_days": 100, "reads": [[0, 500], [5, 30], [20, 2], [60, 1]], "hot_room": 300, "hot_percent": 80, "read_ms": [20, 100, 4000], "limit_ms": 100, "price": [200, 80, 20], "fee": [0, 1, 10], "warm_min": 10, "budget": 90000}

Output
{"hot_days": 20, "warm_days": 40}
room:ok hot_reads:ok read_time:ok cost:ok
{"hot_days": 5, "warm_days": 50}
room:ok hot_reads:ok read_time:ok cost:ok
```

Wahi photos aur wahi daam 20 hot days maangte hain jab wo bahut padhi jaati hain, aur 5 jab nahi.

## Samasya samjho

- Har tier ke do daam hain: GB rakhne ka aur use wapas padhne ka.
- Cold se ek dheema read ausat me sau se zyada tez reads jitna bhaari hota hai.
- Warm ka sabse chhota bill poora lagta hai, chahe photos ek hi din rukein.

> **Note:** Model ek aam din dikhata hai, shuruaat ke bahut baad ka. Pehle mahinon me kam data hota hai aur bill chhota hota hai.

## Hal tak pahuncho

### Example 1: ek age, do tiers

Maan lo ek din ki photos 50 GB hain. Warm 60 paise prati GB leta hai aur koi fee nahi, cold 20 paise aur har read par 8 ki fee. Is age par cold mahine me 2000 paise bachata hai. Din me 5 reads hon to fees 30 guna 5 guna 8, yaani 1200 hain, isliye cold jeetta hai. 10 reads hon to 2400 hain, isliye warm jeetta hai.

**Kyun ye example?** Seema wahan hai jahan fees bachat ke barabar ho jaayein. Wo is par nirbhar hai ki age kitni padhi jaati hai, na ki wo kitni purani hai.

### Brute force

Zyada se zyada 180 guna 180 jodiyan, aur har ek 180 ages par jaati hai: har case me lagbhag 60 lakh steps.

### Optimal

Age ke hisaab se reads ka running total banao. Tab ek tier ke reads do totals ka farak hain, isliye ek jodi ka hisaab thode se steps me ho jaata hai. Room batata hai ki hot days zyada se zyada kitne hon, aur hot reads ka hissa ki kam se kam kitne. Unke beech har ginti ke saath warm days ki har ginti aazmao, jo jodiyan dheemi hain unhe chhodo, aur sabse sasti rakho. Warm ke sabse chhote bill ki wajah se daam achanak badhta hai, isliye yahan koi shortcut nahi liya gaya.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(keep²) hai aur extra space O(keep) hai.

Aam galti: Sirf GB ka daam dekhna. Bill ka doosra hissa reads ka hai, aur time limit bhi poori karni hoti hai.

**File ko thande tier me tab bhejo jab uske reads kam ho jaayein, aur saste GB par bharosa karne se pehle fees dekho.**
