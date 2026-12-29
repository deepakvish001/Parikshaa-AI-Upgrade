## Samasya

**Har bus ke liye clerk ke type kiye distance ko odometer ke distance se compare karo, aur batao ki kitni sheets milti hain, kitni alag hain aur kitni compare nahi ho sakti.**

## Samasya samjho

Ek hi baat do jagah likhi ho to 2 copies dheere-dheere alag ho jaati hain. Depot ke liye ye bura hai, tumhare liye achha: tum bus dar bus naap sakte ho ki typing kitni dhyaan se hui.

Par har farak galti nahi hota. 5 digits wala odometer 99999 se 0 par jaata hai. Tab `KM_IN - KM_OUT` negative hota hai, jabki bus ne kuch ajeeb nahi kiya.

> **Note:** "Check nahi ho sakta" apne aap mein ek jawab hai. Use "milta hai" mein mat jodo, aur "alag hai" mein bhi mat jodo.

## Hal tak pahuncho

**Kyun ye example?** Sample 2 mein sheet 1 par odometer ghoom kar phir se shuru hota hai: `30 - 99950` matlab -99920, aur 100000 jodne par 80 milta hai, theek wahi jo type hua tha. Is niyam ke bina ek imaandaar sheet sabse bada gap dikhati hai.

Pehle ek sheet par kaam karo. Uska gap `ABS(km_run - distance)` hai. NULL ke saath hisaab NULL deta hai, isliye missing number wali sheet ka gap bina kisi extra test ke NULL ho jaata hai.

Phir counts aasaan hain. `COUNT(gap)` check hui sheets hain, `COUNT(*) - COUNT(gap)` baaki, aur `MAX(gap)` NULL ko chhod deta hai. Saare gap NULL hon to `MAX` bhi NULL hai, jaisa humein chahiye.

> **Note:** `ABS` poore farak ke bahar lagta hai, kabhi `km_in - km_out` ke bahar nahi. Woh 80 km ko 99920 bana dega.

## Code likho

Pehla tab har sheet ka ek gap rakhta hai. Doosra odometer ke liye `% 100000` leta hai, aur check hui sheets ko buses ki list se join karta hai.

[[code-tabs]]

## Jaancho aur seekho

Aisi bus jo hili hi nahi, kam type kiya hua distance, aur aisi bus try karo jiski ek bhi sheet poori nahi.

**Time complexity:** `n` sheets ke liye `O(n log n)`: gaps ke liye ek pass, aur groups ke liye ek sort.

**2 columns mein se ek chunne se pehle gino ki woh kitni baar alag bolte hain.**
