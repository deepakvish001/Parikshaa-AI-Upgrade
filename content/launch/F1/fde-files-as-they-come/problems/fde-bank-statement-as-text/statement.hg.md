Dairy cooperative ka bank account statement sirf us text ki tarah deta hai jo printer par jaata. Lambe particulars agli lines par chale jaate hain, aur page kisi entry ke beech mein khatam ho sakta hai. Accountant ko har entry ka ek record chahiye.

```
Account 4471, Dairy Cooperative
Date        Particulars              Amount
02/11/2026  MILK SALE CITY DEPOT     18,400.00 CR
            BILLS OF
Page 1 of 2
Date        Particulars              Amount
            28/10/2026 AND LATER
03/11/2026  FEED BILL                 7,250.50 DR
*** END OF STATEMENT ***
Please keep this paper.
```

**`read_statement(text)` likho.** `date`, `text` aur `amount` wale dicts ki list return karo, statement ke kram mein. Line ke kinaaron ke spaces ka koi matlab nahi, aur lagataar kai spaces ek gine jaate hain.

- Entry us line se **shuru** hoti hai jisme dono hon: shuru mein `02/11/2026` jaisi date, aur ant mein `18,400.00 CR` ya `7,250.50 DR` jaisa amount. Unke beech jo hai wo uske `text` ka pehla tukda hai; wo na bhi ho sakta hai.
- Baaki har line apne upar wali entry ko aage badhati hai, chahe wo date se shuru ho ya amount par khatam ho, bas dono nahi. Uske shabd ek space ke baad `text` mein jud jaate hain.
- Ye lines kisi entry ki nahi hain, aur kisi entry ko khatam bhi **nahi** kartin: khaali line, theek `Page 1 of 2` jaisi line (koi bhi do numbers), aur line `Date Particulars Amount`.
- Pehli entry se pehle ki lines chhoot jaati hain. `***` se shuru hone wali pehli line statement khatam karti hai: wo aur uske baad ka sab chhoot jaata hai. Aisi line na ho to ant tak padho.

Upar ke statement mein pehli entry ka text `MILK SALE CITY DEPOT BILLS OF 28/10/2026 AND LATER` hai. `date` aur `amount` jaise chhape hain waise rehte hain, `CR` ya `DR` se pehle ek space ke saath.
