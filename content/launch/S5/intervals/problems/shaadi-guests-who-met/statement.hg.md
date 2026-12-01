Jaipur me Pooja didi ki shaadi ek hafte chalti hai, aur family hall kabhi khaali nahi rehta. Har guest register me do numbers `a` aur `b` likhta hai: guest minute `a` se minute `b` tak hall me hai. Wo minute `a` ke dauraan wahan hai, aur us pal tak jaa chuka hai jab minute `b` shuru hota hai. Minutes pehli rasm se gine jaate hain.

Do guests **milte** hain agar wo ek hi pal hall me hon. To guests `[a, b)` aur `[c, d)` theek tab milte hain jab `a < d` aur `c < b`. Agar ek guest minute `50` par jaata hai aur doosra minute `50` par aata hai, to wo bas ek doosre se chook jaate hain: ye milna **nahi** hai.

Photographer har us jodi ki group photo print karna chahta hai jo mili, aur sabse zyada logon se milne wale guest ko ek special frame dena chahta hai.

**Jo guests mile unki jodiyon ki ginti print karo. Phir wo guest print karo jo sabse zyada doosre guests se mila, aur wo kitno se mila.** Guests register ke order me `1` se numbered hain. Agar kai guests barabar sabse badi ginti se mile, to sabse chhota guest number print karo.

Function `meetings(stays)` likho jo ye teen numbers lautaye. `8 · 10^4` guests ke saath jodiyon ki ginti `2^31` paar kar sakti hai, to uske liye 64-bit integers lo. Har jodi check karna bahut dheema hai.
