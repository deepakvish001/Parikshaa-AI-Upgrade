## Samasya

**Crane ki slips ko hires mein jodo, kharab din hatakar daam lagao, aur wapas dene wale paise nikalo.**

```text
Input
1
{"slips": [{"crane": "TC-04", "from": "2026-06-01", "to": "2026-06-04", "paid": 2000000}, {"crane": "TC-04", "from": "2026-06-03", "to": "2026-06-06", "paid": 2000000}], "breakdowns": [{"crane": "TC-04", "from": "2026-06-05", "to": "2026-06-05"}], "rates": {"TC-04": {"day": 500000, "long_day": 400000}}, "long": 7, "as_of": "2026-06-30"}

Output
[{"back": 1500000, "crane": "TC-04", "hires": [{"from": "2026-06-01", "paid_days": 5, "paise": 2500000, "to": "2026-06-06"}]}]
```

Slips ke aath din asal mein sirf chhe din hain, aur unme se ek kharab din tha.

## Samasya samjho

- Har period ke dono sire gine jaate hain, isliye lambaai farq plus ek hai.
- Paas paas ke dinon ki slips ek hire hain, aur isse long rate mil sakta hai.
- Kharab din daam kam karte hain, lambaai kabhi nahi.

> **Note:** Builder ko purani slips ke saath judi hui hires dikhao. Sirf total se agla jhagda shuru hota hai.

## Hal tak pahuncho

### Example 1: hostel ka kamra jo kai slips par book hua

Slips 1 se 5, 6 se 8 aur 7 se 7, kharab 5 aur 5 se 6, long hai 8. Jodkar: 1 se 8, aath din, long rate. Kharab din jodkar: 5 aur 6. Paid din: chhe.

**Kyun ye example?** Isme ek touch karti slip hai, ek doosri ke andar, aur ek din jo do notes mein hai.

### Brute force

Har din set mein daalo aur us par chalo. Galti hona mushkil hai, par ek ek saal ki 200 slips matlab 73000 din rakhna.

### Optimal

Periods ko pehle din se sort karo. Jo period ab tak ke ant ke zyada se zyada ek din baad shuru ho, wo sirf us ant ko aage badhata hai, peeche kabhi nahi. Breakdowns ke liye wahi helper use karo. Do spans ke common din baad wali shuruaat se pehle wale ant tak, plus ek, ya kuch nahi.

## Code likho

Input padho, `settle_hires` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + h · b) per case, for h hires and b joined breakdowns hai aur extra space O(n) hai.

Aam galti: Sirf wahi periods jodna jo koi din share karte hain. Dono din samet dates mein 4 aur 5 June padosi hain, aur hire toot jaati hai.

**Pehle dono lists ko jodo, uske baad hi gino aur daam lagao.**
