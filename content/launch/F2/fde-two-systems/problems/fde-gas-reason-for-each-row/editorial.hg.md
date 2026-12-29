## Samasya

**Billing aur bank ka poora farak samjhao: har item ki 1 row, har row ki 1 wajah.**

## Samasya samjho

Wajah sajaawat ke liye nahi hai. Har wajah clerk ko alag jagah bhejti hai: ruko, bank ko call karo, receipt hatao, ya customer ko paisa wapas do. Jis row ki 2 wajah ho sakti hon uspar behas shuru ho jaati, isliye list ka ek order hai aur pehli sach line jeetti hai.

> **Note:** Query likhne se pehle wajah aur unka order customer ke saath tay karo. Phir `CASE` bas usi page ki copy hai.

## Hal tak pahuncho

**Pehle har item ki 1 row saare facts ke saath, phir rules.** Facts yeh hain: kitni receipts aur bank lines, dono sums, sabse chhota aur sabse bada amount, sabse nayi receipt.

Ek reference lo jiski 90300 ki 2 receipts hain aur 90300 ki 1 bank line. **Kyun ye example?** Raw tables ka join bank line ko dono receipts ke saath jodta hai. Uska amount do baar jud jaata hai, gap 0 ho jaata hai, aur double entry `'agrees'` kehti hai. Pehle group karo to item 2 receipts, 1 line aur -90300 ka gap dikhata hai.

NULL ka bhi dhyaan rakho. `GROUP BY pay_ref` saare NULLs ko 1 group mein daal deta hai, aur bank charge kisi unknown credit mein ghul jaata. Aisi har row ko apna naam milta hai.

## Code likho

Pehla tab dono tables ko ek ke neeche ek rakhta hai. Doosra har side ko alag group karta hai aur phir join karta hai, jo safe hai kyunki tab tak har item 1 row hai.

[[code-tabs]]

## Jaancho aur seekho

**Sum hamesha check karo.** Sample 1 mein gaps ka jod -274845 hai, aur 338800 - 613645 bhi -274845 hai. Yeh 2 numbers mil jaayein to koi row na khoyi hai na dohrayi gayi. Owner ko yeh line dikhao.

**Time complexity:** dono tables ki `N` rows ke liye `O(N log N)`.

**Aam galtiyan:** group karne se pehle join, saare NULLs ek dher mein, aur rules ka alag order.
