Ek card printer ke paas kuch computers hain jo order ke design ko print file mein badalte hain. Files ek hi queue mein rukti hain, jo pehle aaya wo pehle. Ek bada wedding planner subah das baje 60 albums bhejta hai, aur har ek ke liye hamara program planner ke apne dheeme server se bhaari tasveerein laata hai.

**Customer ne kya dekha.** "Mrs Pillai ko 50 saade card chahiye the, ek minute ki file. Wo do baje tak yahan baithi rahin. Chaaron computers planner ki tasveerein la rahe the." Owner Mr Fernandes chaar aur computers khareedna chahte hain. Tum uski jagah ek niyam batate ho: **ek customer ek samay par zyada se zyada `per` computers busy rakh sakta hai**. Haan kehne se pehle wo kal ka din phir dekhna chahte hain, ek baar jaisa tha aur ek baar niyam ke saath.

**`replay(files, computers, per)` likho.** `files` queue hai, usi kram mein jisme files aayi. Har file ek dict hai jisme `who` (customer), `at` (kis second par aayi) aur `takes` (ek computer ko usme kitne second lagte hain) hain.

- Khaali computer turant wo file leta hai jo **chal sakne wali files mein sabse pehle aayi**: yaani jo ruki hain aur jinka customer us waqt `per` se kam computers busy rakhta hai. Jo customer limit par pahunch gaya uski files apni jagah par rehti hain, aur baaki unse aage nikal jaati hain.
- Second `s` par shuru hui file `s + takes` par khatam hoti hai. Usi second mein uska computer agli file le sakta hai, aur us second mein aane wali file pehle se ruki hui maani jaati hai.
- Ek dict return karo: `starts`, har file kis second par shuru hoti hai, `files` ke kram mein; aur `longest`, har customer se uski kisi file ke sabse lambe intezaar tak ka dict (start minus `at`).

Function ke aas paas ka program use har din ke liye do baar bulata hai: `per` ko `computers` ke barabar rakh kar, yaani kal jaisa tha, aur niyam ke saath.
