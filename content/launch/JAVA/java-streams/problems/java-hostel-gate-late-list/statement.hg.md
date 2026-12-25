Hostel gate ke register mein `n` entries hain. Har entry mein student ka naam hai aur 9 pm ke kitne minutes baad wo andar aaya. Negative number matlab 9 pm se pehle.

Warden `limit` minutes ki chhoot deta hai. Student **late** tab hai jab minutes `limit` se **zyada** hon.

**`static List<String> lateNames(List<Entry> register, int limit)` likho.** `Entry` hai `record Entry(String name, int minutes)`. Late students ke naam **capital letters** mein, register ke order mein return karo. Jo student do baar late aaya wo do baar aayega. Koi late na ho to empty list return karo; program tab `NONE` print karta hai.

Ise ek stream se karne ki koshish karo: kuch entries rakho, phir har ek ko naam mein badlo.
