## Samasya

**Har alarm rule ko uski precision, recall aur F1 do.**

```text
Input         Output
1             0.666667 0.666667 0.666667
2 6           0.600000 1.000000 0.750000
1 0 1 0 1 0
1 1 1 0 0 0
1 1 1 1 1 0
```

Rule 1 teen baar bajta hai, 2 asli hain, aur fraud 3 hain, isliye teeno scores 2/3 hain. Rule 2 paanch baar bajta hai aur teeno pakadta hai, jisse 0.6, 1 aur 0.75 milte hain.

## Samasya samjho

- Precision rings se divide hoti hai, isliye jhoothe alarm use girate hain.
- Recall frauds se divide hota hai, isliye chhoote hue fraud use girate hain.
- Saare rules ka `truth` ek hi hai, isliye frauds ki ginti sab ke liye barabar hai.

> **Note:** Jo rule har payment par bajta hai uska recall 1 hai. Jo ek hi pakke fraud par bajta hai uski precision 1 hai. Dono achhe alarm nahi, aur F1 ye dikha deta hai.

## Hal tak pahuncho

### Example 1: raat wala rule

Fraud 8 hain. Rule 5 baar bajta hai aur 2 pakadta hai. Precision 2/5 hai, yaani 0.4. Recall 2/8 hai, yaani 0.25. F1 ke upar 2 guna 0.4 guna 0.25 hai, yaani 0.2, aur neeche 0.65, isliye F1 lagbhag 0.308 hai.

**Kyun ye example?** Neeche wala number 0.65, 1 se kam hai, aur wahin 0 se bachne ka laparwah tareeka galat ho jaata hai.

### Brute force

Rules par loop, aur andar payments par loop. 200,000 values par chal jaata hai, par har value ek dheema Python step leti hai.

### Optimal

Table ko `truth` se multiply karo: NumPy truth ko har row ke saath milata hai. `axis=1` ke saath jodo to har rule ki ek ginti milti hai. Phir wahin divide karo jahan neeche wala number 0 se bada ho, baaki jagah 0 rehne do. F1 ke liye bhi yahi karo.

## Code likho

Input padho, `alarm_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r n) hai aur extra space O(r n) hai.

Aam galti: Har jagah `np.maximum(bottom, 1)` lagana. Ginti ke liye theek hai, par F1 ke neeche do shares ka jod hota hai, jo 0.3 bhi ho sakta hai.

**Precision rings ko dekhti hai, recall frauds ko, aur F1 ko dono chahiye.**
