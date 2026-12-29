## Samasya

**Har plan ke liye un dino ke hisse batao jin par do alag prices hain ya koi price nahi.**

## Samasya samjho

Kharab jodon ki list likhna aasaan hai aur Devika ke kisi kaam ki nahi: teen offices ho to ek kharab hafta paanch jodon se ban sakta hai. Wo din theek karti hain, isliye jawab dino mein hona chahiye.

> **Note:** Poochho ki same price par overlap galti hai ya nahi. Yahan nahi hai. Unhe bhi batate to asli galtiyan unke neeche dab jaati.

## Hal tak pahuncho

Ek plan lo: poore 2027 ke liye 499 ki ek row, February ke das dino ke liye 499 ki ek row, aur May ke liye 399 ki ek row. **Kyun ye example?** February ki chhoti row jaldi khatam hoti hai. Sirf usse compare karo to May tak ke din khaali lagte hain, jabki lambi row unhe cover karti hai.

Isliye rows ko rows se compare mat karo. Price sirf wahan badal sakta hai jahan koi row shuru hoti hai ya kisi ke end ke agle din. Plan ko in dino par kaato: January, February ke das din, April ke end tak, May, baaki saal. Ek tukde ke andar hamesha wahi rows laagu hain. Unhe gino: koi nahi to `'no price'`; sabse kam price sabse zyada se neeche ho to `'two prices'`. Yahan sirf May ka tukda kharab hai.

Ek hi takraav ko doosri rows kai tukdon mein kaat sakti hain. Same faisle wale padosi tukde phir se jud jaate hain.

## Code likho

Aadhe khule tukde lo: pehla din, aur aakhri ke baad ka din. Khula end bahut door ki date banta hai aur aakhir mein wapas NULL ho jaata hai. Backwards wali rows `UNION ALL` se aati hain.

[[code-tabs]]

## Jaancho aur seekho

Wo rows test karo jinka theek ek din common hai, jo sirf chhooti hain, ek saath teen prices, aur do khuli rows. **Time complexity:** `K` rows wale plan ke liye `O(K * K)`, kyunki har tukda plan ki rows dekhta hai; jodon wale tareeke mein bhi utna hi lagta hai.
