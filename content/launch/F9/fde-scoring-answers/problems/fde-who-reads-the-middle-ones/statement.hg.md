Ek recruitment desk warehouses mein jobs bharta hai. AI har resume ko 0 se 100 tak score deta hai: ye insaan kitna theek baithta hai? Ab desk ki maalik Kavita do lines kheenchna chahti hai. Upar wali line ke upar insaan turant shortlist, neeche wali ke neeche turant mana, aur koi sirf beech ke resumes padhega. "Ek achhe forklift driver ko mana karna mujhe us packer se kahin mehnga padta hai jise hum bekaar mein bulate hain. Aur mere do reader sab kuch nahi padh sakte."

Pichhle mahine sab kuch logon ne padha tha, isliye tumhe pata hai ki sach mein kaun achha tha.

**`choose_lines(resumes, costs, room)` likho.** Har resume ek dict hai jisme `role`, `score` (0 se 100) aur `good` (`True` ya `False`) hain. `costs` har role ke liye paise mein teen costs ka dict deta hai: `missed`, `wasted` aur `read`. `room` wo sabse badi ginti hai jitne resumes log padh sakte hain.

Do poore numbers `low` aur `high`, jahan `0 ≤ low ≤ high ≤ 101`, resume ka faisla karte hain:

- `score ≥ high`: shortlist. Insaan achha na ho to role ka `wasted` lagta hai.
- `score < low`: mana. Insaan achha ho to role ka `missed` lagta hai.
- baaki sab: ek insaan padhta hai aur sahi faisla karta hai. Role ka `read` hamesha lagta hai.

Jin mein zyada se zyada `room` resumes padhe jaate hain, un mein se **sabse kam total cost** wali do lines dhoondho. Kai ki cost barabar ho to wo lo jisme sabse kam resumes padhe jaate hain; phir sabse chhota `low`; phir sabse chhota `high`.

Ek dict return karo jisme `low`, `high`, `cost`, `read` (kitne padhe jaate hain), `missed` (kitne achhe mana hue) aur `wasted` (kitne jo achhe nahi the shortlist hue) hon.
