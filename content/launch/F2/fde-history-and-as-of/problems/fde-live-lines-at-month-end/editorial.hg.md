## Samasya

**Badlavon ke log se har maange gaye mahine ke end par har status ki lines gino.**

## Samasya samjho

Mahine ki rows ginna ek doosre sawaal ka jawab hai: kitni baar kuch badla. Khareedne wale ko haalat chahiye, aur haalat tab tak rehti hai jab tak nayi na aaye, bina row wale mahino mein bhi.

> **Note:** "Mahine ka end" ka matlab maalik ke saath pakka karo. Yahan wo aakhri din ke baad ki aadhi raat hai. Agar purani reports shaam chhe baje print hoti thi, to unke numbers tumhare numbers se us shaam ke badlavon jitne alag honge.

## Hal tak pahuncho

Sample 1 ki L-1 ko dekho: 3 April ko live, 15 June ko closed. **Kyun ye example?** Uski May mein koi row nahi, aur May ki rows ginne se wo kho jaati. May ke end ke liye 1 June se pehle ki saari rows dekho, aur sabse nayi ab bhi April wali hai: live.

Limit par phisalna aasaan hai. Text `2027-01-31 18:40:00` `2027-01-31` se bada hai, kyunki wo lamba hai. Isliye `<= last day` us din ki aadhi raat ke baad ka sab kuch kho deta hai. "Agle mahine ki pehli tareekh se pehle" mein aisa chhed nahi, aur ye February mein bhi chalta hai.

## Code likho

Mahino ko limit se neeche ki rows se jodo, har mahine aur line ke liye `ROW_NUMBER`, number 1 rakho. `report_months` se `LEFT JOIN` khaali mahine bachata hai, aur `CASE` ka `COUNT` wahan 0 deta hai.

[[code-tabs]]

## Jaancho aur seekho

23:59:59 ka aur 00:00:00 ka badlav, ek second mein do rows, aur pehli line se pehle ka mahina test karo. **Time complexity:** `M` mahino aur `N` rows ke liye `O(M * N log N)`. Mahine bahut hon to iski jagah periods banao.
