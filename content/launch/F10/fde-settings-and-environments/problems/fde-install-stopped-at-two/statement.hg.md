Hosur ke ek hospital ne tumhara software shaam chhe baje start kiya aur sab theek laga. Raat do baje pehli blood report aani thi, aur program ruk gaya: laboratory ki machine ka address kisi ne bhara hi nahi tha. Unke IT room se Mr. Murugesan gaadi chalakar aaye, address bhara, phir start kiya, aur teen baje program **agli** khaali setting par ruk gaya.

Wo ek hi cheez maangte hain: program start hote hi unhe **sab kuch** ek saath bata de jo missing hai.

**`missing_settings(needed, settings)` likho.** `needed` dicts ki list hai:

- `name`: wo setting jo bhari honi chahiye;
- `when` (hamesha nahi hota): ek switch ka naam. Ye setting **tabhi** chahiye jab `settings` mein us switch ki value theek `true` ho.

`settings` naam se value ka dict hai. Setting missing hai jab

- uska naam `settings` mein nahi hai, ya
- uski value `null` (Python mein `None`) hai, ya
- uski value aisa text hai jo khaali hai ya jisme sirf spaces hain.

`0` aur `false` bhari hui values hain. Missing naamon ki list return karo, `needed` ke order mein.
