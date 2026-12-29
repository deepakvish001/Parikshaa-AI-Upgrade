## Samasya

**Pata karo ki har purana version abhi kaun use karta hai, pehle kise phone karna hai, aur aaj kaunse version band ho sakte hain.**

```text
Input
1
{"today": "2027-04-10", "sunsets": {"v1": "2027-04-30", "v2": "2027-03-31"}, "log": [{"day": "2027-04-09", "caller": "yard-screen", "version": "v1", "calls": 40}, {"day": "2027-04-10", "caller": "yard-screen", "version": "v1", "calls": 35}, {"day": "2027-01-04", "caller": "asha-cement", "version": "v2", "calls": 9}, {"day": "2027-01-05", "caller": "asha-cement", "version": "v2", "calls": 9}]}

Output
{"close": ["v2"], "phone": [{"caller": "yard-screen", "calls": 75, "days_left": 20, "version": "v1"}]}
```

Sample 1 mein `v2` ka roz wala caller teen mahine se chup hai aur date nikal chuki hai, isliye `v2` band hota hai. `v1` ka abhi ek caller hai.

## Samasya samjho

- Silence ka apne aap mein koi matlab nahi; use caller ke apne sabse lambe gap se milaya jaata hai.
- Do version par ek caller yaani do jodiyan. Naya version use karna ye saabit nahi karta ki purana khatam hai.
- `close` ko dono chahiye: date nikal gayi ho, aur koi call na karta ho.

> **Note:** Kai teams purane version ko test ke liye ek ghanta band bhi karti hain. Jo chhoot gaye the wo khud phone karte hain.

## Hal tak pahuncho

### Example 1: har das din mein aane wala caller

Call ke din 1, 11 aur 21 March hain. Gap 10 aur 10 hain, isliye 20 din tak ki silence normal hai. 10 April ko silence 20 hai: abhi call karta hai. 11 April ko 21 hai: ruk chuka hai.

**Kyun ye example?** 7 din ki ek fixed limit se ye caller har call ke baad gaya hua maana jaata.

### Brute force

Har jodi ka calendar banao aur din ba din chalkar khaali box gino. Niyam wahan saaf dikhta hai, par zyada tar box khaali hain.

### Optimal

Lines ko jodi aur din se group karo, isse kai servers ki lines bhi jud jaati hain. Har jodi ke din sort karo. Padosi din gap dete hain, aakhri din silence deta hai, aur ek chakkar 30 din ki calls deta hai. Phone list ke version wahi hain jo khule rehne chahiye.

## Code likho

Input padho, `closing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(l log l) for l lines hai aur extra space O(l) hai.

Aam galti: Date aate hi band kar dena. Date customers se kiya vaada hai; log batata hai ki wo suna gaya ya nahi.

**Silence ko caller ki apni aadat se naapo, aur wahi band karo jo sach mein chup hai.**
