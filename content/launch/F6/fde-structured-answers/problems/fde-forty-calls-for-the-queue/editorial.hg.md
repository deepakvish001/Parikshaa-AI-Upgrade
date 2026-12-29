## Samasya

**Thodi si calls ko kai chats mein barabar baanto, jaano kab rukna hai, aur jo sabse achha mila wo aage do.**

```text
Input
1
{"max_tries": 3, "calls": 5, "chats": [{"id": "c1", "replies": [{"request": {"to": "Goa"}, "errors": []}]}, {"id": "c2", "replies": [{"request": {"to": "Leh"}, "errors": ["date", "class"]}, {"request": {"to": "Leh", "date": "2027-01-04"}, "errors": ["class"]}, {"request": {"to": "Leh", "date": "2027-01-04", "class": "economy"}, "errors": []}]}]}

Output
{"asked": [["c1", []], ["c2", []], ["c2", ["date", "class"]], ["c2", ["class"]]], "result": {"c1": {"request": {"to": "Goa"}, "status": "done"}, "c2": {"request": {"class": "economy", "date": "2027-01-04", "to": "Leh"}, "status": "done"}}}
```

Ek chat pehle round mein band ho jaati hai, isliye baad ke rounds mein sirf `c2` hai. Uski errors do se ek aur phir zero hoti hain.

## Samasya samjho

- Do limits hain. Ek budget ko ek chat se bachati hai, doosri contract ko.
- `stuck` calls bachata hai: wahi errors matlab model unhe samjha nahi.
- Sabse achhi request hamesha aakhri nahi hoti.

> **Note:** Asli desk par har status ki apni list hoti hai. Kai chats ek hi field par `stuck` hon to aksar prompt kamzor hota hai ya check galat.

## Hal tak pahuncho

### Example 1: do chats aur teen calls

Chat p ki errors `to`, `date` hain, phir sirf `date`. Chat q time out hoti hai. Pehla round: p, phir q. Doosra round: phir p, aur teesri call lag gayi. Dono khuli hain, isliye dono ko `calls`. p ke paas ek error wali request hai, q ke paas kuch nahi.

**Kyun ye example?** Isme dikhta hai ki timeout ki bhi call lagti hai, aur chat behtar ho kar bhi adhoori reh sakti hai.

### Brute force

Har chat ko akela ant tak chalao, har call ko uska round do, saari calls sort karo aur budget par kaato. Jawab sahi hai, par isme un calls ke jawab chahiye jo kabhi hui hi nahi.

### Optimal

Khuli chats ko queue mein rakho. Aage wali lo, call gino, uski pichhli errors bhejo, aur uska record badlo. Ab bhi khuli ho to wo peeche jaati hai. Rounds apne aap ban jaate hain, aur dono limits ek hi jagah dekhi jaati hain.

## Code likho

Input padho, `clear_queue` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c + k) per case, c chats and k calls hai aur extra space O(c) hai.

Aam galti: Har chat ke liye loop ke andar dobara koshish karna. Likhne mein yahi seedha lagta hai, aur pehli kharab chat poori shaam kha jaati hai.

**Limit tabhi kaam ki hai jab ye bhi tay ho ki us tak pahunchne par kya hoga.**
