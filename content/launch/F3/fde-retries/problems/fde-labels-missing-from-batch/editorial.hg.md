## Samasya

**Kuch rounds mein jitne ho sakein utne label lo, sirf khule wale maango, aur har parcel ka hisaab do.**

```text
Input
1
{"refs": ["P1", "P2", "P3"], "size": 2, "rounds": 3, "parts": {"P1": [503], "P2": [429]}, "calls": {}}

Output
{"result": {"failed": {}, "labels": {"P1": "L-P1", "P2": "L-P2", "P3": "L-P3"}}, "sent": [["P1", "P2"], ["P3"], ["P1", "P2"]]}
```

P1 aur P2 503 aur 429 ke saath aate hain, jo baad mein chal sakte hain. P3 ko round 1 mein label mil gaya, isliye teesri call mein sirf P1 aur P2 hain.

## Samasya samjho

- Call ka status call ke baare mein hai; har hisse ka apna status hai.
- Gayab hissa bhi failure hai, bas chup wala.
- Groups har round mein naye kaate jaate hain, isliye kai groups ke khule hisse saath jaate hain.

> **Note:** Asli program mein do rounds ke beech ruka bhi jaata hai, har baar thoda zyada. Yahan wo chhoda gaya hai taaki groups saaf dikhein.

## Hal tak pahuncho

### Example 1: paanch label, size 2, do rounds

Round 1 AB, CD, E bhejta hai. B gayab hai aur D ka 500 hai. Round 2 ek hi call bhejta hai, BD. B phir gayab ho to `failed` mein B ke saath `None` hai.

**Kyun ye example?** Do aadhe achhe groups ek chhoti call ban jaate hain, aur bina label wale parcel ka naam pata hota hai.

### Brute force

Har reference ka poora itihaas rakho aur har round mein usse khuli list phir banao. Groups wahi bante hain, par har parcel ke liye `rounds` tak entries rakhni padti hain, jabki sirf aakhri chahiye.

### Optimal

Dohraav hatao, kram rakho. Har round mein khuli list ko groups mein kaato. Results ko `ref` se dict mein daalo, phir us group par chalo jo bheja tha, taaki kuch kho na sake. Label reference ko nipta deta hai, aakhri status bhi, aur baaki sab agli khuli list mein jaate hain.

## Code likho

Input padho, `get_labels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds * n) hai aur extra space O(n) hai.

Aam galti: Group ki jagah results par chalna. Tab jo hisse courier bhool gaya wo kisi list mein nahi hote, aur dukaan ko packing ki mez par pata chalta hai.

**Jo bheja use gino, jo wapas aaya use nahi.**
