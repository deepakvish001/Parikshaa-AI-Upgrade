## Samasya

**Kai stores par deletion ki ek raat ka kaam karo, taaki koi copy wala job use palat na sake.**

```text
Input
1
{"patient": "LP-88", "today": "2026-11-30", "nights": 4, "stores": [["search", [{"id": "R1", "people": ["LP-88"], "keep_until": null}]], ["booking", [{"id": "B1", "people": ["LP-88"], "keep_until": null}]], ["reports", [{"id": "R1", "people": ["LP-88"], "keep_until": null}, {"id": "T1", "people": ["LP-88"], "keep_until": "2030-03-31"}]]], "copies": [["booking", "reports"], ["reports", "search"]], "busy": [{"night": 1, "store": "reports", "after": 0}]}

Output
{"came_back": 1, "left": {"booking": [], "reports": [["T1", []]], "search": [["T1", []]]}, "nights": [{"busy": ["reports"], "clean": ["booking"], "waiting": ["search"]}, {"busy": [], "clean": ["booking", "reports", "search"], "waiting": []}], "work": 5}
```

Pehli raat `reports` chup hai, isliye `search` ko nahi chhua jaata, jabki wo jawab de deta. Ek record usmein wapas aata hai, jaisa niyam pehle se jaanta hai. Doosri raat kram hai `booking`, `reports`, `search`.

## Samasya samjho

- Waiting aage badhta hai: waiting store ke peeche jo hai wo bhi wait karta hai.
- `blank` record ko doosron ke liye, ya kaanoon ke liye rakhta hai.
- Function pichhli raat ka kuch yaad nahi rakhta; `find` batata hai ki kya bacha hai.

> **Note:** Backup wo store hai jahan koi job nahi pahunchta. Labs bhoole gaye logon ki list rakhti hain aur har restore ke baad use lagati hain.

## Hal tak pahuncho

### Example 1: ek line mein chaar stores

A se B, B se C, C se D, aur B busy hai. A clean hai. B ek delete ke baad ruk jaata hai. C B ke liye rukta hai. D ka source C busy nahi hai, par clean bhi nahi, isliye D bhi rukta hai. Kal ke liye sirf B aur uske peeche wale bachte hain.

**Kyun ye example?** Jo store galat ho jaata wo fail hue store se do kadam door hai.

### Brute force

Saare stores par baar baar chalo aur unhe tay karo jinke sources tay hain. Copies ki sabse lambi line jitne chakkar ke baad wahi teen lists milti hain.

### Optimal

Har store ko ek baar tay karo, pehle uske sources, aise function se jo khud ko call karta hai aur jawab yaad rakhta hai. Source clean nahi to waiting. Warna records ek hi `try` ke andar karo, aur kahin bhi aaya `Busy` store ka ant badal de.

## Code likho

Input padho, `forget_tonight` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s + c + r) per night hai aur extra space O(s + c) hai.

Aam galti: Copies ko isliye khaali kar dena ki wo aaj jawab de rahi hain. Subah wo phir bhari hoti hain, aur patient ke paas chitthi hai ki use delete kar diya gaya.

**Pehle jharna saaf karo, phir nadi.**
