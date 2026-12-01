Jabalpur ke Kendriya Vidyalaya me sports day hai. Coach Rathore ke saamne class 9 ki roll list hai, har student ke stamina points ke saath: `s[1], ..., s[n]`, roll list ke kram me.

Unhe ek relay squad bhejna hai. Kaagzi kaam aasan rakhne ke liye squad **lagaatar roll numbers wale students** ka hona chahiye: koi `l..r` jahan `l ≤ r`. Squad utna hi tez daudta hai jitna uska sabse kamzor member jaane de, par har member team ki endurance badhata hai. To coach squad ko aise aankte hain:

**strength = (squad me sabse kam stamina) · (squad ke sabke stamina ka jod)**

**Lagaatar students ke kisi bhi squad ki sabse badi strength print karo.**

Function `bestStrength(s)` (Python aur C me: `best_strength`) likho jo ye number lautaye. Squad me ek hi student ho sakta hai, aur kai students ka stamina barabar sabse kam ho sakta hai. `10^5` students par har pair `l, r` aazmana bahut dheema hai. Strength `10^17` tak ja sakti hai, isliye 64-bit integers lo.
