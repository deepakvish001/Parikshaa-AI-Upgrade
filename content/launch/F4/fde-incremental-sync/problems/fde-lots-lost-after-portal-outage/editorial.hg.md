## Samasya

**Har ghante wale program ko aise theek karo ki portal ke band hone ya queue bharne par na kuch khoye, na kuch dohraye.**

```text
Input
1
{"size": 2, "changes": [{"lot": "ON-1", "bags": 40, "changed_at": 3}, {"lot": "ON-2", "bags": 25, "changed_at": 5}, {"lot": "PO-7", "bags": 90, "changed_at": 8}], "runs": [{"now": 9, "portal": ["down"]}, {"now": 9, "portal": []}]}

Output
[{"mark": 0, "stored": []}, {"mark": 8, "stored": [3, 5, 8]}]
```

Purana program pehli write fail hone se pehle hi 5 save kar deta tha. Agli run 5 ke baad ke changes maangti thi aur use sirf time 8 wala milta tha. Repair ke baad notebook 0 par rehti hai.

## Samasya samjho

- Notebook kehti hai "is time tak sab store hai". Wahan galat time koi shor nahi karta: baad ki har run theek dikhti hai.
- `write` safal hokar bhi batch ka aakhri hissa chhod sakta hai.

> **Note:** Agar program write aur save ke beech mein ruk jaaye, to ek batch do baar jaata hai. Ye chhoti buraai hai, aur jo portal lot number se store karta hai use fark nahi padta.

## Hal tak pahuncho

### Example 1: teen ka batch, jab portal ke paas ek ki jagah hai

Times 4, 6 aur 9 hain. Portal 1 lautata hai. Aakhri store hue change ka time 4 hai, isliye notebook mein 4 jaata hai aur run khatam. Ek ghante baad source 6 aur 9 deta hai.

**Kyun ye example?** Ye dikhata hai ki mark portal ki ginti ke peeche chalta hai, hamare batch ke nahi.

### Brute force

Aage se gino ki portal ne kitne changes store kiye. Notebook ka time hamesha unme se aakhri ka time hai. Isse jawab check hota hai, par asli program portal ka future nahi dekh sakta.

### Optimal

Dono lines ki jagah badlo: pehle write, phir save. Change number `stored` ka time save karo, sirf jab `stored` 0 se upar ho, aur bheje hue se kam store ho to return karo.

## Code likho

Input padho, `send_changes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per run hai aur extra space O(n) hai.

Aam galti: 0 ko dekhe bina `batch[stored - 1]` likhna. Python mein index `-1` aakhri item hai, isliye bhari queue poora batch kho deti hai.

**Pehle kaam, phir mark.**
