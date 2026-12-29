File queue ka ek din phir se chalao, is niyam ke saath: **ek customer ek samay par zyada se zyada `per` computers busy rakh sakta hai**.

Ek card printer ke computers design ko print file mein badalte hain, jo pehle aaya wo pehle. Ek wedding planner ne subah das baje 60 dheeme albums bheje.

**Customer ne kya dekha.** "Mrs Pillai ko 50 saade card chahiye the, ek minute ki file. Wo do baje tak yahan baithi rahin." Owner chaar aur computers khareedna chahta hai. Tum ye niyam batate ho, aur wo kal ka din iske bina aur iske saath dekhna chahta hai.

**`replay(files, computers, per)` likho.** `files` queue hai, usi kram mein jisme files aayi. Har file ek dict hai jisme `who` (customer), `at` (kis second par aayi) aur `takes` (ek computer ko kitne second lagte hain) hain.

1. Khaali computer turant wo file leta hai jo **chal sakne wali files mein sabse pehle aayi**: ruki hui files jinka customer us waqt `per` se kam computers busy rakhta hai. Limit par pahunche customer ki files apni jagah par rehti hain, aur baaki unse aage nikal jaati hain.
2. Second `s` par shuru hui file `s + takes` par khatam hoti hai. Usi second mein uska computer agli file le sakta hai, aur us second mein aane wali file pehle se ruki hui maani jaati hai.

**Ek dict return karo**: `starts`, har file kis second par shuru hoti hai, `files` ke kram mein; aur `longest`, har customer se uski kisi file ke sabse lambe intezaar tak ka dict (start minus `at`).

Tumhara function har din ke liye do baar bulaya jaata hai: `per` ko `computers` ke barabar rakh kar, yaani kal jaisa tha, aur niyam ke saath.
