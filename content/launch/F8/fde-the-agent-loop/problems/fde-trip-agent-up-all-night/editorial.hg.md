## Samasya

**Model se tab tak poocho jab tak plan na mile, par `max_steps` se zyada baar kabhi nahi.**

```text
Input
1
{"request": "A weekend in Kasol", "max_steps": 5, "replies": [{"tool": "search_tents", "args": {"town": "Kasol"}}, {"answer": "Two nights by the river."}], "results": {"search_tents": {"free": 3}}}

Output
{"chat": [{"role": "customer", "text": "A weekend in Kasol"}, {"reply": {"args": {"town": "Kasol"}, "tool": "search_tents"}, "role": "model"}, {"result": {"free": 3}, "role": "tool"}], "ran": ["search_tents"], "returned": {"answer": "Two nights by the river.", "steps": 2, "why": "done"}}
```

Step 1 `search_tents` chalata hai aur do messages jodta hai. Step 2 plan laata hai, isliye `steps` 2 hai aur `why` `done` hai.

## Samasya samjho

- Ek step matlab model ki ek call, wo chahe kuch bhi kahe.
- Tool ka result tabhi kaam ka hai jab model se ek baar aur poocha jaaye.
- `{"answer": ""}` mein field sahi hai, phir bhi wo kuch nahi kehta.

> **Note:** Ye limit customer ki team ko bhi dikhti hai. Agar bahut requests `limit` par khatam hon, to tools ya prompt par kaam chahiye, bada number nahi.

## Hal tak pahuncho

### Example 1: ek parivaar jise Tosh mein do raatein chahiye

`max_steps` 3 hai. Step 1 weather maangta hai, step 2 kuch nahi kehta, step 3 tent hold karna chahta hai. Hold nahi hota, aur loop 3 steps ke saath `limit` lautata hai.

**Kyun ye example?** Isme teeno tarah ki reply hain aur ant bina plan ke hai.

### Brute force

Replies ki list ko bahar se dekho, pehla asli answer dhoondho aur usse pehle ka sab likho. Test mein ye chalta hai, par asli model apni replies pehle se nahi dikhata.

### Optimal

Steps ko `for` se gino. Model se poocho aur jo answer khaali na ho us par turant return karo. Agar ye aakhri step tha, to koi tool chalne se pehle loop chhodo. Warna reply jodo aur phir tool ka result ya chhoti si yaad dilaane wali line.

## Code likho

Input padho, `plan_trip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s · m) per case hai aur extra space O(s) hai.

Aam galti: Pehle tool chalana aur limit baad mein dekhna. Tab aakhri hold operator ke naam par ho jaata hai, aur uska reference kisi ko pata nahi hota.

**Model ke loop ka ant code mein likha hona chahiye, prompt mein nahi.**
