## Samasya

**Batao ki ek visit ne settings mein kya joda, hataya aur badla, zone ke hisaab se.**

```text
Input
1
{"before": {"common": {"fan": 2, "night_min": 16}, "zones": [{"id": "Z1", "heat": true, "water_at": [6, 18]}, {"id": "Z2", "heat": true}]}, "after": {"common": {"fan": 2, "night_min": 10}, "zones": [{"id": "Z1", "heat": true, "water_at": [7, 18]}, {"id": "Z2", "heat": true, "lamp": "red"}]}, "hidden": ["radio_password"]}

Output
[{"at": "Z1.water_at", "from": [6, 18], "to": [7, 18], "what": "changed"}, {"at": "Z2.lamp", "to": "red", "what": "added"}, {"at": "night_min", "from": 16, "to": 10, "what": "changed"}]
```

Sample 1 mein teen entries bachti hain. Mrs. Lakshmi ko `night_min` chahiye, jo 16 se 10 ho gaya.

## Samasya samjho

- `common` aur har zone ek hi tarah ki cheez hain: settings ka dict. Ek function dono ke liye kaafi hai.
- Poore zone ki ek hi entry hoti hai, isliye report chhoti rehti hai.
- `hidden` setting ke naam par lagta hai, wo jahan bhi ho.

> **Note:** Aisi report aksar umeed se lambi hoti hai. Pehle thande gulaabon wali line bhejo, aur neeche poori list.

## Hal tak pahuncho

### Example 1: zones ki list jisme sirf order badla

Pehle: Z1 par 20, Z2 par 22. Baad mein: Z2 par 22, Z1 par 20. Jagah se dekho to dono zones ki heat badli, naam tak badla. Id se dekho to kuch nahi badla, aur jawab `[]` hai.

**Kyun ye example?** Theek isi wajah se seedha text comparison laal tha.

### Brute force

Har setting ko path aur JSON text wali value ki tarah likho, aur do seedhe dicts compare karo. JSON text `1` aur `true` ko muft mein alag rakhta hai. Ids ko lists mein dhoondne se har zone ke liye ek chakkar lagta hai.

### Optimal

Dono taraf id se zone ka dict banao. `common` compare karo, phir har wo zone jo dono mein hai, usi chhote function se; baaki ids poore zone ki tarah report karo. Har setting ek baar dekhi jaati hai.

## Code likho

Input padho, `what_changed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) for s settings on both sides hai aur extra space O(s) hai.

Aam galti: `==` aur `get` par bharosa. Python mein `1 == True` sach hai, aur `get` gayab setting aur `null` setting dono ke liye `None` deta hai.

**Pehchaan se compare karo, aur "maujood nahi", `null`, `0` aur `false` ko chaar alag cheezein rehne do.**
