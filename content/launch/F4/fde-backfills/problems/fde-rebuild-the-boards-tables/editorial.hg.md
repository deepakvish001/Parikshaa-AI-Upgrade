## Samasya

**Har wo job aur mahina dhoondho jise reload chhoota hai, aur batao ki kya saath chal sakta hai aur kise rukna hai.**

```text
Input
1
{"jobs": [{"makes": "use", "reads": [{"table": "readings", "ago": 0}]}, {"makes": "compare", "reads": [{"table": "use", "ago": 0}, {"table": "use", "ago": 1}]}, {"makes": "staff", "reads": [{"table": "rosters", "ago": 0}]}], "loaded": {"readings": ["2025-04"]}, "last": "2025-06"}

Output
{"stuck": [], "waves": [["2025-04 use"], ["2025-04 compare", "2025-05 compare"]]}
```

Sample 1 mein April ka use seedha badalta hai. `compare` apne mahine ka aur pichhle mahine ka use padhta hai, isliye uska April aur May wave 2 mein aate hain.

## Samasya samjho

- Badlaav time mein `ago` mahine aage jaata hai, peeche kabhi nahi.
- Run sirf isi plan ke runs ka intezaar karta hai; baaki tables taiyaar hain.
- `stuck` IT cell ke liye ek message hai: unki apni job list mein loop hai.

> **Note:** Ek wave ke jobs saath saath chal sakte hain, isliye waves ki ginti batati hai ki raat kitni lambi hogi.

## Hal tak pahuncho

### Example 1: bills, arrears aur teen mahine

Bills readings padhte hain; arrears bills aur pichhle mahine ke arrears padhte hain. Load hue: March aur April, `last` May hai. Wave 1: March aur April ke bills. Wave 2: March ke arrears. Wave 3: April ke arrears, jo do runs ka intezaar karte hain. Wave 4: May ke arrears, jabki May ke bills badle hi nahi.

**Kyun ye example?** April ke arrears ke paas rukne ki do wajah hain, aur baad wali faisla karti hai.

### Brute force

Saare mahinon aur jobs par tab tak jao jab tak kuch naya na mile, phir har wave ke liye bache hue saare runs dekho. Sahi hai, par arrears ki lambi chain mein utni waves hain jitne mahine, aur har ek sab kuch dekhti hai.

### Optimal

Har badle hue table-mahine se un runs tak ek baar jao jo use padhte hain. Har run ke liye gino ki kitne runs use data dete hain. 0 wale runs wave 1 hain. Wave khatam hone par uske padhne walon ki ginti ghatao; jo 0 par aaye wo agli wave hai. Jo kabhi 0 par nahi aata wo stuck hai.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r + e) per case, r runs and e reads between them hai aur extra space O(r + e) hai.

Aam galti: Sirf jobs ke naam kram mein lagana. Tab saare mahinon ke arrears ek saath start hote hain, aur har mahina purane balance se shuru hota hai.

**Kram runs ka lagao, jobs ka nahi, aur saaf batao ki kaunse kabhi start nahi ho sakte.**
