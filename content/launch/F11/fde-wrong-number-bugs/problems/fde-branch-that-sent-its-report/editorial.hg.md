## Samasya

**Sheet ko "kuch nahi bika" aur "kuch nahi bataya" mein fark karna sikhao.**

```text
Input
1
{"branches": ["Hazratganj", "Civil Lines", "Sadar"], "reports": [{"branch": "Sadar", "sold": 41000}, {"branch": "Hazratganj", "sold": 90000}, {"branch": "Civil Lines", "sold": 50000}, {"branch": "Sadar", "sold": 40000}]}

Output
{"average": 60000, "lowest": "Sadar", "sent": ["Hazratganj", "Civil Lines", "Sadar"], "total": 180000, "waiting": []}
```

Teeno branches ne zero se bada number bheja, isliye toota hua program bhi sahi sheet deta hai: total 180000, average 60000, aur sabse kam Sadar.

## Samasya samjho

- `sold` ek number ho sakta hai, aur 0 bhi number hai. Wo kehta hai ki dukaan mein kuch nahi bika.
- `None` kehta hai ki form khaali aaya, isliye purana number rehta hai.
- Jis branch ki koi report hi nahi, wo bhi `waiting` mein hai.

> **Note:** Zyadatar raaton mein kisi branch ki bikri zero nahi hoti, isliye ye galti mahino tak report mein chhupi reh sakti hai, jab tak ek din bijli na jaaye.

## Hal tak pahuncho

### Example 1: baarish ka din

Sadar 600 bhejta hai, Kothrud 0, Mall Road khaali form. `sent` mein Sadar aur Kothrud hain, total 600 aur average 300. Tooti hui sheet 600 kehti hai aur do reports maangti hai.

**Kyun ye example?** Ek zero ek saath chaar cheezein badalta hai: dono lists, average aur sabse kam wali branch.

### Brute force

Har branch ke liye reports ko ulta padho jab tak number na mile. Ye sahi hai, aur dheema tabhi jab hazaaron branches hon, kyunki har ek ke liye saari reports phir padhi jaati hain.

### Optimal

Reports ko ek baar padho aur har branch ka aakhri number rakho, sirf `None` ko chhodkar. Branch ne bheja hai, ye tabhi sach hai jab uska naam us dict ki key hai. Khaali condition teen jagah thi, aur teeno badalni hain: padhte waqt, `sent` mein aur `waiting` mein.

## Code likho

Input padho, `morning_sheet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b + r) per case hai aur extra space O(b) hai.

Aam galti: Pehla `if` theek karke ruk jaana. Tab 0 dict mein to rehta hai, par dono lists use phir bahar kar deti hain.

**Zero ek jawab hai; sirf missing value jawab nahi hai.**
