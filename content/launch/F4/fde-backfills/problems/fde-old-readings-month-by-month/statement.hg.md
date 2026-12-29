Ek bijli board ne saalon ki meter readings sambhaal kar rakhi hain. Accounts officer likhti hain: "27 January **se** 9 March **tak** sab kuch naye system mein le aaiye." Unka matlab hai ki dono din bhi shaamil hain.

Board ka archive ek baar mein itna sab nahi deta. Request `[from, to]` ke do niyam hain:

- `from` shaamil hai aur `to` shaamil **nahi** hai, yaani `["2025-04-03", "2025-04-05"]` 3 aur 4 April laata hai. Ek request mein zyada se zyada `days` din hote hain.
- Archive har mahine ki alag file rakhta hai, isliye ek request ke saare din ek hi mahine ke hone chahiye.

**`cut(first, last, days)` likho.** Ye requests ki list lautata hai, sabse purani pehle, jo milkar `first` se `last` tak ka har din laati hain, dono shaamil, aur koi din do baar nahi. `first` se shuru karke har request utni lambi banao jitni dono niyam aur period allow karein: agli wahin se shuru hoti hai jahan pichhli khatam hui.

Dates `"2025-04-03"` jaise text hain, input mein bhi aur output mein bhi. Agar `last`, `first` se pehle hai, to khaali list return karo.
