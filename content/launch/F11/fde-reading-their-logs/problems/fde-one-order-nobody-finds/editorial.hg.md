## Samasya

**Ek client ke order ki har line jama karo, bhale hi har system use alag number se bulata hai.**

```text
Input
1
{"ref": "AM-17", "lines": ["09:15:02.114 gateway ref=AM-17 order=8841 session=S3 msg=order accepted", "09:15:02.150 gateway ref=BK-2 order=8842 session=S3 msg=order accepted", "09:15:02.160 risk order=8841 rule=12 msg=checked", "09:15:02.300 link order=8841 exch=50077 msg=sent to exchange", "09:15:02.410 link order=8842 exch=50078 msg=sent to exchange", "09:15:02.900 link exch=50077 msg=refused by exchange"]}

Output
{"last": "refused by exchange", "lines": [1, 3, 4, 6], "system": "link"}
```

AM-17 se order 8841 milta hai, aur 8841 se exchange number 50077. Lines 1, 3, 4 aur 6 mein in teeno mein se ek hai.

## Samasya samjho

- Teen IDs teen alag kism hain. Number ka matlab sirf apne field ke naam ke saath hai.
- Ek reference ke kai orders ho sakte hain.
- Aakhri line batati hai ki order ka kya hua, aur kisse poochhna hai.

> **Note:** Agar customer ke systems koi saajhi ID aage nahi bhejte, to ek sujhao: trace ID, jise har system copy kare. Peeche chhodne layak ye sabse sasta sudhaar hai.

## Hal tak pahuncho

### Example 1: jodne wali line jo der se aati hai

Line 1: `exch=9`, refused. Line 2: `order=4 exch=9`. Line 3: `ref=AM-1 order=4`. AM-1 se line 3 mein order 4 pata chalta hai, phir line 2 mein exch 9. Ab teeno lines uski hain, pehli bhi.

**Kyun ye example?** File mein kadi ulti hai, isliye ek hi chakkar mein sirf aakhri line milti hai.

### Brute force

Jaani hui IDs ka set rakho aur poori file baar-baar padho jab tak kuch naya na mile. Sahi hai, par har line kai baar parse hoti hai.

### Optimal

Har line ek baar kaato: pehle ` msg=` se pehle ke text mein fields hain. Ek chakkar reference ke orders jama karta hai, doosra un orders ke exchange numbers. Teesra chakkar wo lines rakhta hai jinmein inmein se koi hai.

## Code likho

Input padho, `follow_order` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) per case hai aur extra space O(n) hai.

Aam galti: Sirf number dhoondna. `4` to `40` mein bhi hai, session mein bhi, aur kisi aur ke exchange number mein bhi.

**Pehle IDs ki kadi, phir lines.**
