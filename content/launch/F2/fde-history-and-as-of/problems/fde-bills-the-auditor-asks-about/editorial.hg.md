## Samasya

**Har bill ke liye wo price nikalo jo bill bante waqt pata tha, aur wo jo aaj pata hai.**

## Samasya samjho

Dono taraf ke log jhooth nahi bol rahe. Wo ek hi list ko do alag palon par padh rahe hain. "1 July ko price kya tha?", is ek sawaal ke do sach jawab hain, aur audit ko dono chahiye.

> **Note:** Ye sirf isliye chalta hai ki kuch bhi overwrite nahi hota. Agar kisi customer ki price list usi jagah theek kar di jaati hai, to koi kabhi saabit nahi kar sakta ki tab kya pata tha. Ye agle audit se pehle batao, baad mein nahi.

## Hal tak pahuncho

Teen rows lo: 1 April se 799; 1 July se 899; aur 20 July ko type hui row jo 1 July wala price wapas leti hai. 5 August ka price poochho. **Kyun ye example?** Isme baad ki ek row hai jo price jodti nahi, hataati hai, aur har shortcut isi par fail hota hai.

Pehle NULL filter kar do to 899 phir zinda ho jaata hai. Sirf din se rank karo to wapas lene wali row sabse nayi hai: koi price nahi. Sahi order ye hai: 1 July ki aakhri baat price wapas lena hai, isliye 1 July hat jaata hai; bacha hua sabse naya din 1 April hai, 799 ke saath.

5 July ko bane bill ko wapas lene ka pata nahi tha: tab 899 pata tha, ab 799, isliye `'corrected later'`.

## Code likho

Har `valid_from` ke andar type hone ke time se rank karo, pehla rakho, NULL hatao, phir `valid_from` se rank karo. `book` label se ek hi query dono pal sambhaalti hai. `IS NOT` se compare karo, kyunki jo price pata nahi wo NULL hai.

[[code-tabs]]

## Jaancho aur seekho

Wapas liya gaya price jo phir daala gaya, purane period ki correction jo sabse baad mein type hui, aur entry wale second mein bana bill test karo. **Time complexity:** `B` bills aur ek plan ki `E` entries ke liye `O(B * E log E)`.
