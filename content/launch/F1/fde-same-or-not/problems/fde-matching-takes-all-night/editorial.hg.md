## Samasya

**Saari jodiyan dekhe bina wo jodiyan dhoondho jo dheeme milaan ke laayak hain.**

```text
Input
1
{"cap": 3, "records": [{"id": 1, "name": "asha rao", "phone": "9820012345", "born": 1974, "person": 1}, {"id": 2, "name": "usha rao", "phone": "9111112345", "born": 1951, "person": 2}, {"id": 3, "name": "ashaa rao", "phone": "9000000001", "born": 1974, "person": 1}, {"id": 4, "name": "ravi kale", "phone": "9000000002", "born": 1974, "person": 3}]}

Output
{"asked": 2, "pairs": [[1, 3]]}
```

Chhe jodiyan ho sakti hain. Sirf do ek block mein hain, aur un mein se ek wahi insaan hai.

## Samasya samjho

- Do tarah ke blocks do tarah ki galtiyan maaf karte hain: naya phone, ya alag type hua naam.
- Khaali value se koi block nahi banta.
- Chhoda hua block baaki blocks se kuch nahi chheenta.

> **Note:** Blocking asli jodi ko chhod bhi sakta hai. Logon ki pakki ki hui sau jodiyan lo, gino ki kitni kisi block mein saath hain, aur kaam poora kehne se pehle wo number customer ko batao.

## Hal tak pahuncho

### Example 1: camp ka apna phone

Chaalis records mein volunteer ka phone hai, aur `cap` 10 hai. Sirf wahi block 780 milaan maangta, isliye chhoda jaata hai. Chaalis mein se do Asha hain, 1974 ki; unke name block mein do hi records hain, aur wo milaaye jaate hain.

**Kyun ye example?** Bada block kuch nahi batata, par uske records phir bhi asli patients hain.

### Brute force

Har jodi lo, saste mein dekho ki wo kisi chhote block mein saath hain ya nahi, phir poochho. Dheemi calls ki ginti sahi hai, par 60,000 records par 1.8 arab sasti jaanch phir bhi karni padti hai.

### Optimal

Ek chakkar mein har record ki jagah ko uski keys ke neeche dict mein daalo, key ki kism aage lagakar. Phir `cap` tak ke blocks lo aur andar ki saari jodiyan. Poochhi hui jodiyon ka set dohraav hataata hai. Kaam blocks ke size se badhta hai, list ke square se nahi.

## Code likho

Input padho, `find_same` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · cap) per case hai aur extra space O(n · cap) hai.

Aam galti: `None` ko key bana dena. Tab bina phone wale saare patients ek block mein aa jaate hain, jo ya to bahut bada hota hai ya asli jodiyon samet chhoot jaata hai.

**Pehle saste mein dhoondho ki kaun same ho sakta hai, phir dhyaan se milaao.**
