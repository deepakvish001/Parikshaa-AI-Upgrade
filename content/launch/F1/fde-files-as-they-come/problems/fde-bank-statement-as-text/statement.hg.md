Chhape hue bank statement se har entry ka ek record banao.

Dairy cooperative ko statement sirf printer wale text mein milta hai. Lambe particulars agli lines par chale jaate hain, page ke ant ke paar bhi.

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

**`read_statement(text)` likho.** Line ke kinaaron ke spaces mat gino; lagataar kai spaces ek gine jaate hain.

1. Entry us line se **shuru** hoti hai jisme dono hon: shuru mein date (`02/11/2026`) aur ant mein amount (`18,400.00 CR` ya `7,250.50 DR`). Unke beech jo hai, shaayad kuch nahi, wahan se uska `text` shuru hota hai.
2. Baaki har line, chahe usme date ya amount ho par dono nahi, upar wali entry ko aage badhati hai. Uske shabd ek space ke baad `text` mein jodo.
3. Ye lines kisi entry ki nahi hain aur use khatam bhi **nahi** kartin: khaali line, theek `Page 1 of 2` jaisi line (koi bhi do numbers), aur `Date Particulars Amount`.
4. Pehli entry se pehle ki lines chhod do. `***` se shuru hone wali pehli line aur uske baad ka sab chhod do; wo na ho to ant tak padho.

**`date`, `text` aur `amount` wale dicts ki list return karo, statement ke kram mein.** `date` aur `amount` jaise chhape hain waise rehte hain, `CR` ya `DR` se pehle ek space. Upar pehla `text` `MILK SALE CITY DEPOT BILLS OF 28/10/2026 AND LATER` hai.
