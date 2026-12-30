**Ek class `Matcher` likho jo mithai ki dukaan ke bills ko phone payments se jode jab dono lagataar aa rahe hon, aur kisi event ko zaroorat se zyada der memory me na rakhe.**

Program ek `Matcher(before, after, late)` banata hai. Events ek-ek karke aate hain, apne samay ke kram me nahi; samay poore seconds me hai. Customer bill print hone se thoda pehle bhi pay kar sakta hai, ya uske kuch der baad.

- **Pair:** ek bill aur ek payment tab pair hain jab unka phone number ek ho aur `bill time - before ≤ payment time ≤ bill time + after`. Ek bill kai pairs me ho sakta hai, aur ek payment bhi.
- **Mark:** ab tak ke saare events, bills aur payments milakar, ka sabse bada samay minus `late`. Event ke aane se theek pehle jo mark tha, agar event ka samay usse chhota hai, to wo refused hai. Baaki har event accepted hai, sabse pehla bhi, aur mark ko badha sakta hai.

Do methods likho:

- `add(kind, time, phone, name)` ek event leta hai; `kind` `"bill"` ya `"pay"` hai. Refused event par `None` lautao aur kuch mat badlo. Warna un saare accepted events ke naamon ki list lautao jo pehle aaye aur iske saath pair banate hain, unke samay se sorted, barabar samay hon to aane ke kram me. Koi na ho to `[]`.
- `held()` batata hai ki kitne accepted events abhi tumhari memory me hain. Har `add` ke baad tum theek wahi events bhool chuke ho jo ab koi naya pair nahi bana sakte: abhi ke mark ke barabar ya usse bade samay ka koi event, usi phone number ka ho tab bhi, unke saath pair nahi bana sakta. Baaki sabko rakho, unhe bhi jo pair ban chuke hain.

**Java, C++ aur JavaScript me.**

- Refused event par `add` Java aur JavaScript me `null` lautata hai aur C++ me `nullopt`, khaali list nahi.
- `kind` har language me ek string hai, `"bill"` ya `"pay"`. `phone` bhi string hai.
