## Samasya

**Aadhi job ko ant tak le jao: ya poori, ya aisi jaise shuru hi na hui ho.**

```text
Input
2
{"plan": [{"step": "hold", "undo": true}, {"step": "pay", "undo": false}, {"step": "slip", "undo": true}], "journal": [["hold", "start"], ["hold", "done"], ["pay", "start"], ["pay", "done"]], "standing": ["hold", "pay"], "stops": []}
{"plan": [{"step": "hold", "undo": true}, {"step": "pay", "undo": false}, {"step": "slip", "undo": true}], "journal": [], "standing": [], "stops": []}

Output
{"asked": [], "calls": [["do", "slip"]], "result": "forward", "standing": ["hold", "pay", "slip"]}
{"asked": [], "calls": [], "result": "back", "standing": []}
```

Case 1 mein payment khadi hai aur uska undo nahi hai, isliye slip print hoti hai aur kuch wapas nahi jaata. Sample 2 mein do cases ka journal bilkul ek jaisa hai, aur sirf sawaal unhe alag karta hai.

## Samasya samjho

- Call se pehle likho, to journal jaanta hai ki kuch hua ho sakta hai. Baad mein likho, to wo jaanta hai ki hua.
- Jo step tay hai uske liye sawaal nahi chahiye.
- Poori job mein sirf wapas ho sakne wale steps bhi ho sakte hain. Use wapas mat lo.

> **Note:** `recover` ke andar stop aaye to uska code bhi `recover` hi hai. Isliye wo apne steps bhi usi tarah likhta hai.

## Hal tak pahuncho

### Example 1: hold, van aur pay, van ke undo mein ruka hua

Journal van ke `undo` par khatam hota hai. Sawaal batata hai ki wo ab bhi khadi hai: `done` likho. Payment khadi nahi hai, isliye raasta peeche ka hai: van ke liye `undo`, call, `undone`, phir hold ke liye wahi.

**Kyun ye example?** Direction kahin likhna nahi padta. Wo usi se nikalta hai jo khada hai.

### Brute force

Seedha desk ko dekho aur bachi hui calls ki list banao. Kaagaz par ye sahi hai, par kaam par iska matlab har stop ke baad sab kuch poochna hai.

### Optimal

Har step ki aakhri line lo. Open wale ke baare mein poocho aur jawab likho. Khade steps se direction chuno. Phir bachi hui calls karo, har ek apni do lines ke beech.

## Code likho

Input padho, `recover` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(l + s) per run hai aur extra space O(s) hai.

Aam galti: Bina done wali start ko "nahi hua" padhna. Zyadatar stops tab aate hain jab program jawab ka intezaar kar raha hota hai, isliye call aksar pahunch chuki hoti hai.

**Likho kya karne wale ho, karo, likho ki ho gaya, aur stop ke baad sirf gap ke baare mein poocho.**
