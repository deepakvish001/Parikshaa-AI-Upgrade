## Samasya

**Pata karo ki kitne waybills ki 0, 1, 2 ya zyada receipts hain, taaki pata ho ki 2 tables ka join kya karega.**

## Samasya samjho

"One to one" ek vaada hai. Ek taraf se jhootha ho to report waybill ko do baar dikhati hai aur uska paisa do baar ginti hai. Doosri taraf se jhootha ho to waybills gayab ho jaate hain. Dono galtiyan baad mein mushkil se dikhti hain, aur abhi aasaani se.

- 0 receipts: cash aaya hi nahi, ya kisi ne type nahi kiya.
- 2 ya zyada: paisa hisson mein aaya, ya receipt do baar type hui.

> **Note:** Tables kitni bhi badi hon, result chhota hai. Tum use meeting mein padh kar suna sakte ho.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 mein 2 receipts wala waybill hai. Sample 2 mein bina receipt wale waybills hain, aur saath mein woh receipts bhi jo kisi ki nahi.

Do baar gino. Pehle har waybill ko uski receipts ki ginti milti hai. Phir waybills us ginti se group hote hain.

Pehli ginti `WAYBL` se shuru honi chahiye, `LEFT JOIN` ke saath. Sirf `CASH_RCT` ko group karein to bina receipt wala waybill kabhi dikhta hi nahi, aur bhatki hui receipts ghus aati hain.

> **Note:** Bina receipt wale waybill ke liye `LEFT JOIN` NULL se bhari 1 row deta hai. `COUNT(*)` us row ko ginta hai aur 1 kehta hai. `COUNT(r.rcno)` 0 kehta hai. `COUNT(r.amt)` bhi jaal hai: asli receipt mein amount NULL ho sakta hai.

## Code likho

Pehla tab join se ginta hai. Doosra har row ke andar ginta hai. Teesra pehle receipts ko group karta hai, phir join karta hai.

[[code-tabs]]

## Jaancho aur seekho

Aise waybills jinki koi receipt nahi, bina amount wali receipt, aur bina waybill wali receipts try karo. `waybills` column ka jod saare waybills ke barabar hona chahiye.

**Time complexity:** `W` waybills aur `R` receipts ho to `O(W + R log R)`: receipts ek baar waybill se sort hoti hain, ya `CASH_RCT.WBNO` par index ye kaam kar deta hai. Doosre tab ko woh index chahiye: uske bina har waybill saari receipts padhta hai, `O(W · R)`.

**Sirf "kya ye one to one hai?" mat poocho. Poocho ki kitnon ke 0, 1 aur zyada hain.**
