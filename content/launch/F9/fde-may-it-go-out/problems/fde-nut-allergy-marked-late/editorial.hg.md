## Samasya

**Ek shaam chalao aur khatarnaak version ko bina koi complaint khoye bahar karo.**

```text
Input
1
{"events": [{"do": "came", "id": "M-1", "to": "new"}, {"do": "came", "id": "M-2", "to": "old"}, {"do": "sorted", "id": "M-1", "by": "new", "kind": "late"}, {"do": "danger", "id": "M-1"}, {"do": "came", "id": "M-3", "to": "new"}, {"do": "sorted", "id": "M-1", "by": "old", "kind": "unsafe_food"}], "limit": 1}

Output
{"given_again": ["M-1"], "open": {"M-1": ["old", "unsafe_food"], "M-2": ["old", null], "M-3": ["old", null]}, "stopped_at": 4, "to_check": []}
```

Pehli report hi version 2 ko event 4 par rokne ke liye kaafi hai. M-1 apna galat kind khokar naye sire se sort hoti hai, aur M-3 version 2 tak kabhi nahi pahunchti.

## Samasya samjho

- Complaint ki teen baatein hain: kis version ke paas hai, uska kind, aur band hai ya nahi.
- `reported` mein complaints hain, reports nahi; ek message par do call ek hi galti hai.
- Jis band complaint ka kind version 2 se aaya use galat jawab mila ho sakta hai, isliye insaan ko dekhna hai.

> **Note:** Laal button ko zaroorat se pehle kisi shaant subah aazmao. Jis raaste se koi kabhi wapas nahi aaya wo sirf ummeed hai.

## Hal tak pahuncho

### Example 1: ek der se aaya jawab

Rokne ke waqt M-5 version 2 ka intezaar kar rahi hai, isliye purane version ko di jaati hai. Das second baad version 2 `late` jawab deta hai. M-5 ab purane ke paas hai, `by` mein new hai, aur jawab chhod diya jaata hai. Phir purana `cold` kehta hai, aur wo gina jaata hai.

**Kyun ye example?** Version 2 ruk gaya hai, par jo usne shuru kiya tha wo ab bhi aata hai.

### Brute force

Pehle rokne wala event dhoondo, phir har complaint ki kahani alag se saare events padhkar batao. 2000 events aur 700 complaints par ye das laakh se zyada baar dekhna hai; dheema hai, par bharosa karna aasaan.

### Optimal

Dict mein har complaint ka record rakho aur event dar event use badlo. Jawab sirf khuli, intezaar karti, usi version ki complaint ke liye gina jaata hai. Jab reported complaints ka set limit tak pahunche, dict par ek chakkar lagao: version 2 ki khuli complaints doosre ke paas jaati hain, band wali jinka kind hai likh li jaati hain.

## Code likho

Input padho, `evening` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(e) per case hai aur extra space O(e) hai.

Aam galti: Sirf nayi complaints ka switch badalna. Tab jo version 2 ka intezaar kar rahi hain wo hamesha intezaar karti hain, aur subah se pehle kisi ko pata nahi chalta.

**Wapas jaane ka matlab hai switch bhi, aur chal raha kaam bhi.**
