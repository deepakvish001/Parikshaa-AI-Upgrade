2 shabd anagrams hote hain jab unme same letters hon, har ek utni hi baar: "earth" aur "heart". `string-patterns` me tumne 1 pair jaancha tha. Ab tumhe poori list milti hai aur shabdon ko **group** karna hai. Har pair compare karna n²/2 checks leta hai. Behtar tareeka har shabd ko ek **key** deta hai, aise ki 2 shabdon ko same key theek tab mile jab wo anagrams hon. Phir key se shabdon ki list wala hash map 1 pass me grouping kar deta hai.

**Key 1: sorted copy.** Letters ko sort karo: "earth", "heart" aur "hater" sab "aehrt" ban jaate hain. Ise likhna aasaan hai aur ye kisi bhi character par chalta hai. Har shabd par O(L log L) lagta hai.

**Key 2: 26 counts.** a se z tak har letter gino, phir counts ko string me badlo. "keen" me e 2, k 1, n 1 hai, to uski key `e2k1n1` ho sakti hai. Har shabd par O(L + 26) lagta hai, jo lambe shabdon me jeetta hai. Ye tabhi chalta hai jab alphabet chhota aur pata ho, jaise lowercase letters.

Counts wali string me koi shak nahi hona chahiye. Agar tum raw counts ko beech me kuch rakhe bina jodo, to 1, 11 aur 11, 1 jaise 26 numbers milkar same text ban sakte hain. Counts ke beech ek letter ya `#` rakho, ya har count ko 1 character ke roop me rakho. Hal kiya udaharan 1 pehle letter likhta hai, phir uska count.

**Ek key jo theek dikhti hai par galat hai:** letter codes ka jod. "ad" 97 + 100 = 197 deta hai aur "bc" 98 + 99 = 197 deta hai, par wo anagrams nahi hain. Key **sirf** anagrams ke liye barabar honi chahiye; jod, guna ya XOR jaankari kho dete hain.

**Hal kiya udaharan 1.** Lucknow ke ek sign painter ke paas 12 boards hain, har ek par 1 shabd. Anagram shabdon wale boards letter stencils ka 1 set share karte hain. Program har shabd ki dono keys print karta hai, phir groups us order me jisme unka pehla shabd aaya. Dono keys 5 groups deti hain. Aakhri line dikhati hai ki kamzor jod wali key "ad" aur "bc" ko same number deti hai.

Groups pehle-dekhe order me aate hain kyunki program C++ me ek `order` list aur Java me `LinkedHashMap` rakhta hai. Saada hash map aise order me print karta hai jo tay nahi hai, aur C++ aur Java ek jaisa nahi chhaapte.
