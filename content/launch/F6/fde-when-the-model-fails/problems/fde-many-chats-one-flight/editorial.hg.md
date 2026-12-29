## Samasya

**Jo ek jaise sawaal ek saath intezaar mein hain wo ek model call baantein, chahe calls fail hon, khabar der se aaye ya log chale jaayein.**

```text
Input
1
{"tries": 2, "old": 30, "events": [{"at": 0, "who": "Asha", "ask": "K712 en"}, {"at": 2, "who": "Bilal", "ask": "K712 en"}, {"at": 3, "who": "Chitra", "ask": "K712 hi"}, {"at": 5, "answer": 1, "text": "Belt 4"}, {"at": 6, "leave": "Chitra"}, {"at": 8, "who": "Dev", "ask": "K712 en"}, {"at": 9, "fail": 3}, {"at": 12, "answer": 4, "text": "Belt 5"}]}

Output
[[0, "start", 1, "K712 en"], [3, "start", 2, "K712 hi"], [5, "send", "Asha", "Belt 4"], [5, "send", "Bilal", "Belt 4"], [6, "cancel", 2], [8, "start", 3, "K712 en"], [9, "start", 4, "K712 en"], [12, "send", "Dev", "Belt 5"]]
```

Chaar logon par chaar calls lagi, par sirf isliye ki ek ki bhasha alag hai aur ek call fail hui. Dev jawab ke baad aaya, isliye use baant nahi saka.

## Samasya samjho

- Baantna un calls ka hai jo abhi chal rahi hain. Jo khatam hui wo cache ka kaam hai.
- `old` ki limit der se aaye sawaal ko aise jawab se bachati hai jo passenger se kam jaanta hai.
- Call kisi ek insaan ki nahi, poore group ki hai.

> **Note:** Aisa group ek server ki memory mein rehta hai. Das servers hon to 140 ki jagah zyada se zyada das calls hoti hain, jo aksar kaafi hai.

## Hal tak pahuncho

### Example 1: sawaalon ki do lehrein

`old` 5 hai. Asha 0 par poochhti hai aur call 1 shuru hoti hai. Ravi 7 par poochhta hai: call 1 7 second purani hai, isliye call 2 shuru hoti hai. 8 par Asha ka jawab aata hai. Ab sirf call 2 chal rahi hai, aur Meena, jo 9 par poochhti hai, usme judti hai. Agar log key ke neeche rakhe hote, to call 1 ka jawab Ravi ko mita deta.

**Kyun ye example?** Ye dikhata hai ki group ka naam call number kyun hona chahiye, aur key sirf uski ek baat.

### Brute force

Ek list mein har intezaar karte passenger ki ek row. Har event poori list padhta hai. Is par bharosa karna aasaan hai, aur ye sirf bheed mein slow hai.

### Optimal

Call number se record tak ek dict. Numbers badhte hain, isliye ek key ka aakhri record sabse baad wali call hai. `answer` aur `fail` pehle record nikalte hain: na mile to khabar purani hai. Fail hone par wahi record naye number ke neeche wapas jaata hai, nayi shuruaat aur ek zyada call ke saath. Jaane wale ka naam har record se nikalta hai, aur jo record khaali ho jaaye wo cancel hota hai.

## Code likho

Ek `Together` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(e · w) per case hai aur extra space O(w) hai.

Aam galti: Pehle passenger ke jaate hi cancel kar dena. Ek passenger wale test mein ye sahi dikhta hai.

**Kaam baanto, par har insaan ki line mein apni jagah rakho.**
