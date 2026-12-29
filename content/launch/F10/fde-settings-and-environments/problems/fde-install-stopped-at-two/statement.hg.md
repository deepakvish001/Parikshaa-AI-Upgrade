Wo saari settings ek saath dhoondho jo program ko chahiye aur kisi ne bhari nahi.

Ek hospital mein tumhara software raat do baje ruk gaya, kyunki ek setting khaali thi. Use bhara gaya, aur ek ghante baad program **agli** khaali setting par ruk gaya. Use start hote hi **sab kuch** batana chahiye jo missing hai.

**`missing_settings(needed, settings)` likho.** `needed` dicts ki list hai:

- `name`: wo setting jo bhari honi chahiye.
- `when` (hamesha nahi hota): ek switch ka naam. Tab setting **tabhi** chahiye jab `settings` mein us switch ki value theek `true` ho.

`settings` naam se value ka dict hai. Setting missing hai jab:

- uska naam `settings` mein nahi hai, ya
- uski value `null` (Python mein `None`) hai, ya
- uski value aisa text hai jo khaali hai ya jisme sirf spaces hain.

`0` aur `false` bhari hui values hain.

**Missing naamon ki list return karo**, `needed` ke order mein.
