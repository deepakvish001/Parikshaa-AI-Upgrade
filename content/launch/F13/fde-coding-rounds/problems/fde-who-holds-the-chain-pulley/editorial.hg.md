## Samasya

**Aane jaane ke log se nikalo ki har tool abhi kahan hai, aur kaunsi entries sach nahi ho sakti.**

```text
Input
1
{"tools": ["CP-1", "CP-2", "DR-5"], "log": [{"n": 1, "day": 3, "what": "issue", "tool": "CP-1", "to": "Rafiq"}, {"n": 2, "day": 3, "what": "issue", "tool": "DR-5", "to": "Sundar"}, {"n": 3, "day": 5, "what": "pass", "tool": "CP-1", "to": "Jerome"}, {"n": 4, "day": 6, "what": "return", "tool": "DR-5"}, {"n": 5, "day": 6, "what": "return", "tool": "CP-2"}]}

Output
{"odd": [5], "out": {"CP-1": ["Jerome", 5]}, "room": ["CP-2", "DR-5"]}
```

Sample 2 mein entry 11 undo hui hai. Uske bina entry 12 ke waqt `CP-1` room mein hai, isliye wo day 9 se Naveen ke paas hai.

## Samasya samjho

- Undo peeche tak asar karta hai: usse badalta hai ki baad ki entries mumkin thi ya nahi.
- "Room mein nahi" ke do matlab hain: tool kisi aadmi ke paas hai, ya hamesha ke liye gaya.
- `odd` mein sirf wo entries hain jo ab bhi gini jaati hain. Undo hui entry kabhi odd nahi hoti.

> **Note:** Storekeeper ko aage odd numbers hi chahiye. Har ek aisa tool hai jo bina entry ke hila.

## Hal tak pahuncho

### Example 1: issue, pass, aur phir issue ka undo

Entry 1 `CP-1` Rafiq ko deti hai, entry 2 use Jerome ko, entry 3 entry 1 ko undo karti hai. Pehle entry 1 hatao. Tab entry 2 aisa tool pass karti hai jo kisi ke paas nahi: wo odd hai, aur tool room mein hai.

**Kyun ye example?** Entry 3 par ek chhota kadam peeche lene se entry 2 dobara kabhi dekhi hi nahi jaati.

### Brute force

Har tool ke peeche akele saari entries mein chalo. Ispar yakeen karna aasaan hai aur board sahi banta hai, par log har tool ke liye ek baar padha jaata hai.

### Optimal

Entries ko number se dict mein daalo, copies khud hat jaati hain. Jin numbers ko undo batata hai unhe hatao. Baaki ko sort karo aur do cheezon ke saath dohrao: room ke tools ka set aur holders ka dict. Jis entry ka tool wahan nahi jahan hona chahiye, wo `odd` mein jaati hai.

## Code likho

Input padho, `tool_board` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m log m) for m entries hai aur extra space O(m) hai.

Aam galti: Undo ko log mein uski apni jagah par lagana. Haal to peeche chala jaata hai, par beech ki entries ka faisla galti ke saath hi ho chuka tha.

**Pehle tay karo ki sach mein kya likha gaya, phir kahani shuru se ek baar sunao.**
