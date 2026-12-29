## Samasya

**Save hue plans ke log ko periods mein badlo, pehle aur aakhri din ke saath.**

## Samasya samjho

Log batata hai ki kisi ne Save kab dabaya, ye nahi ki kuch badla kab. Isliye kuch rows hatani hain, kuch jodni hain, aur kuch (band hone wali) sirf kisi cheez ko khatam karti hain.

> **Note:** Rules ka order maayne rakhta hai. Kavita se poochho kaun sa pehle aata hai, aur likh lo; do order do alag periods dete hain.

## Hal tak pahuncho

1 January ko HOME40, 1 February ko band, 1 March ko phir HOME40 lo. **Kyun ye example?** Dono taraf plan same hai, aur sirf band hona batata hai ki periods do hain.

Pehle har din ki ek row rakho. Phir har row ko pichhli se compare karo, band wali rows bhi: HOME40 aur kuch nahi, NULL aur HOME40, HOME40 aur NULL. Teeno alag hain, isliye teeno aise points hain jahan kuch shuru hota hai. `IS NOT` zaroori hai, kyunki `<>` NULL par kabhi haan nahi kehta. Period ka end agle point ke din se ek kam hai: pehle ka 31 January, doosra khula. Band wali row ab hatao. Pehle hata di to pehla period February mein bhi chalta rahega.

## Code likho

Din ki ek row ke liye `ROW_NUMBER`, points ke liye `LAG`, end ke liye `LEAD`, sab line se partition kiye hue.

[[code-tabs]]

## Jaancho aur seekho

Ek hi din mein badla aur wapas badla plan, lagatar do band rows, aur 29 February ko khatam hone wala period test karo. Phir dekho ki kisi line ke do periods overlap na karein. **Time complexity:** `N` rows ke liye `O(N log N)`, sorting ki wajah se.
