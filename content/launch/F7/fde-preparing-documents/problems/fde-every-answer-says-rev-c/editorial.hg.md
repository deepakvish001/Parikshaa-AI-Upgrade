## Samasya

**Un lines ko dhoondho jo page dar page chhapi hain, aur unhe wahin se hatao jahan wo chhapi hain.**

```text
Input
1
[["Service manual TR-20", "Switch off the motor.", "Close the valve.", "Open the cover.", "Rev C"], ["Service manual TR-20", "Lift out the impeller.", "Look at its edges.", "Clean the seat.", "Rev C"]]

Output
[["Switch off the motor.", "Close the valve.", "Open the cover."], ["Lift out the impeller.", "Look at its edges.", "Clean the seat."]]
```

Dono pages ke kinaare mein "Service manual TR-20" aur "Rev C" hain, 2 mein se 2 pages. Kinaare ki baaki lines ek ek page par hain.

## Samasya samjho

- "Page 41" har page par naya hai. Sirf uska roop dohraata hai.
- Ek tihai kaafi hai, kyunki baayein aur daayein pages ka upar ka hissa aksar alag hota hai.
- Page ke beech ko kabhi haath nahi lagta.

> **Note:** Aisa har niyam kabhi kabhi galti karta hai. Customer ko hataye gaye roopon ki list dikhao: das lines, ek minute mein padhi jaati hain.

## Hal tak pahuncho

### Example 1: 6 pages, pages 1, 3 aur 5 par ek upar ki line

Us line ka roop 3 pages par hai. 3 guna 3 yaani 9, kam se kam 6, isliye wo chhapi hui hai. "Close the valve." sirf page 2 ki aakhri line hai, 1 page, isliye wo rehti hai.

**Kyun ye example?** Upar ki line theek aadhe pages par hai, aur "aadhe se zyada" wala niyam ise chhod deta hai.

### Brute force

Kinaare ki har line ke liye saare pages phir se padho aur gino. Chhote manual ke liye ye 60 guna 60 pages hain, aur hazaar manuals ke liye bahut zyada.

### Optimal

Pehla chakkar: kinaare ki har line ko uske roop mein badlo, ek page ke roop set mein daalo, aur set ko counter mein jodo. Doosra chakkar: kinaare ki wo lines chhodo jinka roop kam se kam 2 pages aur kam se kam ek tihai pages par hai. Set ki wajah se har page ek baar gina jaata hai.

## Code likho

Input padho, `clean_pages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for n lines hai aur extra space O(p) for p pages hai.

Aam galti: Lines ko har jagah se hatana. Jo safety warning kuch pages ke shuru mein hai, wahi khatarnak step se pehle bhi hai, aur wahan use rehna hai.

**Dohraav chhapi lines ko dhoondhta hai, jagah asli lines ko bachati hai.**
