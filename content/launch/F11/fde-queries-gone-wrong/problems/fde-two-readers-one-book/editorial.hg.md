## Samasya

**Har copy ka 1 aakhri scan dhoondho, aur woh scan wapsi ka nahi hai to copy ko list mein rakho.**

## Samasya samjho

16:42 par kya hua? Clerk ne galti se book Anwar ke card par di, wapas li, aur Leela ko di. 3 scans, sab ek hi minute mein.

Purani query har copy ka sabse baad ka **time** dhoondhti hai aur us par wapas join karti hai. In 3 scans ka wahi time hai. Wapsi ko `WHERE` nikaal deta hai, 2 lendings bachti hain, aur dono readers ko call jaata hai.

Shelf wali copies mein bhi yahi galti hai: ek minute mein di aur wapas li gayi. Lending ka time bhi sabse baad ka hai, isliye woh bach jaati hai.

> **Note:** `MAX` value deta hai, row nahi. Us par wapas join karna tabhi safe hai jab har key ke liye value unique ho. Minutes mein nahi hoti, aur seconds mein bas kam baar fail hoti hai.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 mein 5521 ka woh minute hai, ek renewal, aur ek copy jo wapas aa gayi.

Aisa order chahiye jisme barabari na ho. Time pehle aata hai, kyunki scans der se pahunch sakte hain. Ek minute ke andar bada `SCAN_NO` baad ka hai, jaisa technician kehta hai. Us order ke saath `ROW_NUMBER` theek 1 row ko number 1 deta hai.

Uske baad hi poocho ki woh row `R` hai ya nahi. Sirf lendings mein dekhoge to usi minute mein wapas aayi book list mein reh jaayegi.

## Code likho

Pehla tab scans ko number deta hai. Doosra 2 steps mein chalta hai: aakhri minute, phir usme aakhri number.

[[code-tabs]]

## Jaancho aur seekho

Aisi wapsi test karo jo nayi lending ke baad pahunchti hai, aur aisi jise kisi ne scan nahi kiya. Phir gino: har `acc_no` ek hi baar aana chahiye.

**Time complexity:** `N` scans ke liye `O(N log N)`.

**Har "latest" par poocho "2 barabar hue to?"** Jawab customer ko pata hota hai, yahan technician ko.
