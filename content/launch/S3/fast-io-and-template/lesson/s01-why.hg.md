Sahi solution ko bhi Time Limit Exceeded mil sakta hai, kyunki uska padhna aur chhapna dheema hai. Contests me 10^6 numbers wale input aur 10^5 lines wale jawab aam hain. Default settings ke saath C++ `cin` aur `cout`, aur Java `Scanner` aur `System.out.println`, asli kaam se zyada time I/O par laga sakte hain.

Ye chapter ise ek baar me theek karta hai. Aap seekhoge ki **buffer** aur **flush** kya hain, wo 2 C++ lines aur Java ka reader aur writer jo I/O tez banate hain, numbers ke baad poori line kaise padhein, aur aise debug messages kaise chhapein jo jawab na bigaadein. Aakhir me aapke paas apna **template** hoga: wo file jisse har problem shuru karte ho, jahan har line ki ek wajah hai.

> **Note:** Fast I/O dheeme algorithm ko nahi bachata. n = 10^6 ke liye O(n^2) idea kisi bhi template ke saath fail hota hai. Fast I/O ek constant kharcha hatata hai, aur bade inputs par wahi constant verdict tay kar sakta hai.
