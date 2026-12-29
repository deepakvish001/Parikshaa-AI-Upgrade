## Samasya

**Chaar stores se ek insaan ka sab kuch ikattha karo, aur jo doosron ka ya staff ka hai use bahar rakho.**

```text
Input
1
{"card": "LP-9", "staff_only": ["doctor_note"], "stores": {"patients": [{"id": "LP-3", "name": "R. Kamble", "phone": null, "merged_into": "LP-9"}, {"id": "LP-9", "name": "Ravi Kamble", "phone": "5550012345", "merged_into": null}, {"id": "LP-10", "name": "Imran", "phone": "5550067890", "merged_into": null}], "reports": [{"id": "R1", "patient": "LP-3", "test": "TSH", "value": 4, "doctor_note": "nervous, call first"}, {"id": "R2", "patient": "LP-10", "test": "TSH", "value": 2}], "bills": [{"id": "B1", "lines": [{"patient": "LP-9", "test": "HbA1c", "paise": 45000}], "total": 45000}], "messages": [{"id": "M1", "phone": "5550012345", "about": "LP-9", "text": "Your report is ready."}, {"id": "M2", "phone": "5550012345", "about": null, "text": "Lab closed on Friday."}]}}

Output
{"bills": [{"id": "B1", "lines": [{"paise": 45000, "patient": "LP-9", "test": "HbA1c"}], "total": 45000}], "by_hand": [], "messages": [{"about": "LP-9", "id": "M1", "phone": "5550012345", "text": "Your report is ready."}, {"about": null, "id": "M2", "phone": "5550012345", "text": "Lab closed on Friday."}], "patients": [{"id": "LP-3", "merged_into": "LP-9", "name": "R. Kamble", "phone": null}, {"id": "LP-9", "merged_into": null, "name": "Ravi Kamble", "phone": "5550012345"}], "reports": [{"id": "R1", "patient": "LP-3", "test": "TSH", "value": 4}]}
```

LP-3 LP-9 mein merge hai, isliye uski report bhi jaati hai. Imran ki report nahi jaati. Bina card wala message use milta hai, kyunki wo phone sirf uske card par hai.

## Samasya samjho

- Cards ki chain banti hai, aur wo chain ke kisi bhi card se likh sakta hai.
- Share kiya bill uski lines tak kaata jaata hai, naye total ke saath.
- Share kiya phone saboot nahi hai, isliye wo messages koi insaan padhta hai.

> **Note:** Kuch bhi bhejne se pehle pakka karo ki chitthi sach mein Ravi ki hai. Warna export khud hi leak ban jaata hai.

## Hal tak pahuncho

### Example 1: ek phone par patni aur pati

Ravi ke cards A aur B hain, aur B A mein merge hai. Phone 1 B par hai, aur Sunita ke card C par bhi. Phone 1 par gaya bina `about` wala message dono taraf aata hai, isliye uski ID `by_hand` mein jaati hai. C par phone na hota to wo Ravi ka hota.

**Kyun ye example?** Wahi message ek aise card ki wajah se jagah badalta hai jo uska hai hi nahi.

### Brute force

Uske card se shuru karo aur jude hue cards tab tak jodo jab tak set badhna band na ho, phir har message ke liye saare patients dekho. Sahi hai, bas dheema.

### Optimal

Har card ka aakhri card nikalo; ant ek ho to insaan ek hai. Phones ke dono set ek baar banao. Phir har store par ek hi walk hai aur ek hi sawaal, aur har record staff ke fields ke bina naya banta hai.

## Code likho

Input padho, `export_for` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p² + n) per case hai aur extra space O(p) hai.

Aam galti: Uske messages phone se dhoondhna. Zyadatar logon ke liye ye chal jaata hai, aur phir pati ko bata deta hai ki patni ki report taiyaar hai.

**Pehle ye ki wo kaun hai, phir ye ki har record mein uska kya hai.**
