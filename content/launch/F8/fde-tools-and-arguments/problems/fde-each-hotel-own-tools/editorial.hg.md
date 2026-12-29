## Samasya

**Ek tool, ek hotel aur ek insaan ke liye tay karo ki wo is waqt chal sakta hai ya nahi.**

```text
Input
1
{"catalog": [{"name": "bill.show", "needs": ["desk"]}, {"name": "bill.refund", "needs": ["desk", "money"]}, {"name": "spa.book", "needs": []}], "steps": [["change", "hill", ["bill.*"], []], ["offer", "hill", ["desk", "money"]], ["call", "hill", ["desk", "money"], "bill.refund"], ["call", "hill", ["desk"], "spa.book"]]}

Output
[["bill.refund", "bill.show"], "run", "not_available"]
```

`bill.*` dono bill tools kholta hai, aur insaan ke paas refund ke dono rights hain. `spa.book` ko koi right nahi chahiye, par pahaad wale hotel ki koi entry us par nahi baithti.

## Samasya samjho

- Offer aur call ek hi rule par chalne chahiye. Rule ki do copies dheere dheere alag ho jaati hain.
- Har inkaar par "not available" kehna kisi curious guest ko doosre hotels ke baare mein kuch nahi batata.
- Khaali `needs` wala tool sabke liye hai, par sirf un hotels mein jinke paas wo hai.

> **Note:** Har roki hui call ko hotel aur insaan ke saath log mein likho. Ek shaam mein bahut saari hon to setting galat hai, ya koi darwaaze try kar raha hai.

## Hal tak pahuncho

### Example 1: jheel wala hotel, jo baarish mein apna boat house band kar deta hai

Hotel ke `on` mein `*` hai aur `off` mein `boat.*`. Model ko pichhle turn se `boat.book` yaad hai aur wo use call karta hai. `*` baithta hai, phir `off` ka `boat.*` bhi baithta hai, isliye jawab "not available" hai. `boathouse.photos` ab bhi khula hai, kyunki uska naam `boat.` se shuru nahi hota.

**Kyun ye example?** Isme strong `off`, model ki yaaddaasht aur dot, teeno ek chhote case mein hain.

### Brute force

Saare changes mein peeche jaakar is hotel ka aakhri change dhoondho, aur dono lists ko asli naamon mein likho. Ye sahi aur slow hai, aur dikhata hai ki sirf aakhri change maayne rakhta hai.

### Optimal

Har hotel ki abhi ki lists rakho. Ek helper batata hai ki entry naam par baithti hai ya nahi. Ek method teeno sawaal baari baari poochta hai, aur `offer` aur `call` dono usi se jaate hain, isliye purane offer ki kisi baat par bharosa nahi hota.

## Code likho

Ek `ToolGate` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(entries) for a call, O(tools · entries) for an offer hai aur extra space O(tools + entries) hai.

Aam galti: Model ke liye list filter karna aur phir wo jo bhi call kare chala dena. Ye menu hai, taala nahi.

**Kam dikhao, aur darwaaze par dobara check karo.**
